import {
  DEFAULT_FONT_SCALE,
  FONT_SCALES,
  FONT_SCALE_MODE,
  PREVIEW_MODE,
  PREVIEW_ORIENT,
  setPreviewFontScale,
  setPreviewMode,
} from '@/main/rendering/preview.js';
import { initialUrlParams } from '@/utils/urlState.js';

const STORAGE_KEYS = {
  mode: 'constructor_preview_mode',
  orient: 'constructor_preview_orient',
  fullscreen: 'constructor_preview_fullscreen',
  fontScale: 'constructor_preview_font_scale',
  fontMode: 'constructor_preview_font_mode',
};

const FONT_MODES = Object.values(FONT_SCALE_MODE);
const FONT_MODE_LABELS = { [FONT_SCALE_MODE.TEXT]: 'text only', [FONT_SCALE_MODE.PAGE]: 'page zoom' };

const POSITIONED_CLASS = 'is-positioned';
const DRAGGING_CLASS = 'is-dragging';
const VIEWPORT_MARGIN = 8;

const FULLSCREEN_CLASS = 'preview-fullscreen';
const FULLSCREEN_ICONS = { on: '/icons/minimize.svg', off: '/icons/maximize.svg' };
const OPEN_OVERLAY_SELECTOR =
  '#panel.open, .custom-select-wrapper.is-open, .swal2-container, #device-bar .device-bar__popover:not([hidden])';

const MODES = Object.values(PREVIEW_MODE);
const ORIENTS = Object.values(PREVIEW_ORIENT);

const firstValid = (validValues, candidates) => candidates.find((value) => validValues.includes(value));

const readInitialPreview = () => {
  const urlMode = firstValid(MODES, [initialUrlParams.view]);
  const mode = urlMode ?? firstValid(MODES, [localStorage.getItem(STORAGE_KEYS.mode), PREVIEW_MODE.DESKTOP]);

  if (mode === PREVIEW_MODE.DESKTOP) return { mode, orient: PREVIEW_ORIENT.PORTRAIT };

  const storedOrient = urlMode ? null : localStorage.getItem(STORAGE_KEYS.orient);
  const orient = firstValid(ORIENTS, [initialUrlParams.orient, storedOrient, PREVIEW_ORIENT.PORTRAIT]);

  return { mode, orient };
};

const readInitialFontScale = () => {
  const scales = FONT_SCALES.map(String);
  const scale = firstValid(scales, [
    initialUrlParams.font,
    localStorage.getItem(STORAGE_KEYS.fontScale),
    String(DEFAULT_FONT_SCALE),
  ]);
  const fontMode = firstValid(FONT_MODES, [
    initialUrlParams.fontMode,
    localStorage.getItem(STORAGE_KEYS.fontMode),
    FONT_SCALE_MODE.TEXT,
  ]);

  return { scale: Number(scale), fontMode };
};

const setupFontScale = (deviceBar, setState) => {
  const button = deviceBar.querySelector('#device_font');
  const popover = deviceBar.querySelector('#device_font_popover');
  const modeButtons = [...popover.querySelectorAll('[data-font-mode]')];
  const scaleButtons = [...popover.querySelectorAll('[data-font-scale]')];
  let { scale, fontMode } = readInitialFontScale();

  const isOpen = () => !popover.hidden;

  const setOpen = (open) => {
    popover.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };

  const showState = () => {
    const isScaled = scale !== DEFAULT_FONT_SCALE;
    button.setAttribute('aria-pressed', String(isScaled));
    button.title = isScaled ? `Font size ${scale}% (${FONT_MODE_LABELS[fontMode]})` : 'Font size';
    modeButtons.forEach((modeButton) =>
      modeButton.setAttribute('aria-pressed', String(modeButton.dataset.fontMode === fontMode)),
    );
    scaleButtons.forEach((scaleButton) =>
      scaleButton.setAttribute('aria-pressed', String(Number(scaleButton.dataset.fontScale) === scale)),
    );
  };

  const apply = () => {
    localStorage.setItem(STORAGE_KEYS.fontScale, String(scale));
    localStorage.setItem(STORAGE_KEYS.fontMode, fontMode);
    showState();
    setPreviewFontScale(scale, fontMode);
  };

  const closeOnOutsideClick = (event) => {
    if (isOpen() && !popover.contains(event.target) && !button.contains(event.target)) setOpen(false);
  };

  const closeOnEscape = (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false);
  };

  setState('previewFontMode', fontMode);
  setState('previewFontScale', scale);
  showState();

  button.addEventListener('click', () => setOpen(!isOpen()));
  modeButtons.forEach((modeButton) =>
    modeButton.addEventListener('click', () => {
      if (modeButton.dataset.fontMode === fontMode) return;
      fontMode = modeButton.dataset.fontMode;
      apply();
    }),
  );
  scaleButtons.forEach((scaleButton) =>
    scaleButton.addEventListener('click', () => {
      const nextScale = Number(scaleButton.dataset.fontScale);
      if (nextScale === scale) return;
      scale = nextScale;
      apply();
    }),
  );
  document.addEventListener('pointerdown', closeOnOutsideClick, true);
  document.addEventListener('keydown', closeOnEscape);

  return {
    setAvailable: (isAvailable) => {
      button.hidden = !isAvailable;
      if (!isAvailable) setOpen(false);
    },
  };
};

const isOverlayOpen = () =>
  document.body.classList.contains('outlook-preview-open') ||
  Boolean(document.querySelector(OPEN_OVERLAY_SELECTOR)) ||
  [...document.querySelectorAll('.modal-backdrop')].some((modal) => getComputedStyle(modal).display !== 'none');

const setupFullscreen = (button) => {
  const icon = button.querySelector('img');

  const setFullscreen = (isOn) => {
    document.body.classList.toggle(FULLSCREEN_CLASS, isOn);
    button.setAttribute('aria-pressed', String(isOn));
    button.title = isOn ? 'Exit fullscreen' : 'Fullscreen';
    icon.src = isOn ? FULLSCREEN_ICONS.on : FULLSCREEN_ICONS.off;
    icon.alt = button.title;

    if (isOn) localStorage.setItem(STORAGE_KEYS.fullscreen, '1');
    else localStorage.removeItem(STORAGE_KEYS.fullscreen);
  };

  const isFullscreen = () => document.body.classList.contains(FULLSCREEN_CLASS);

  const leaveOnEscape = (event) => {
    if (event.key === 'Escape' && isFullscreen() && !isOverlayOpen()) setFullscreen(false);
  };

  setFullscreen(localStorage.getItem(STORAGE_KEYS.fullscreen) === '1');
  button.addEventListener('click', () => setFullscreen(!isFullscreen()));
  document.addEventListener('keydown', leaveOnEscape, true);
};

const setupDragging = (bar, handle) => {
  let position = null;

  const clamp = (value, max) => Math.min(Math.max(value, VIEWPORT_MARGIN), Math.max(VIEWPORT_MARGIN, max));

  const placeAt = (left, top) => {
    const { width, height } = bar.getBoundingClientRect();
    position = {
      left: clamp(left, window.innerWidth - width - VIEWPORT_MARGIN),
      top: clamp(top, window.innerHeight - height - VIEWPORT_MARGIN),
    };

    bar.classList.add(POSITIONED_CLASS);
    bar.style.left = `${position.left}px`;
    bar.style.top = `${position.top}px`;
  };

  const resetPosition = () => {
    position = null;
    bar.classList.remove(POSITIONED_CLASS);
    bar.style.left = '';
    bar.style.top = '';
  };

  const keepInViewport = () => {
    if (position) placeAt(position.left, position.top);
  };

  const startDrag = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();

    const rect = bar.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    placeAt(rect.left, rect.top);

    const move = (moveEvent) => placeAt(moveEvent.clientX - offsetX, moveEvent.clientY - offsetY);

    const stop = () => {
      bar.classList.remove(DRAGGING_CLASS);
      handle.releasePointerCapture(event.pointerId);
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', stop);
      handle.removeEventListener('pointercancel', stop);
    };

    bar.classList.add(DRAGGING_CLASS);
    handle.setPointerCapture(event.pointerId);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  };

  handle.addEventListener('pointerdown', startDrag);
  handle.addEventListener('dblclick', resetPosition);
  window.addEventListener('resize', keepInViewport);
};

export const setupDeviceBar = ({ deviceBar }, setState) => {
  const viewButtons = [...deviceBar.querySelectorAll('[data-view]')];
  const rotateButton = deviceBar.querySelector('#device_rotate');
  let { mode, orient } = readInitialPreview();
  const fontScale = setupFontScale(deviceBar, setState);

  const showState = () => {
    viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === mode)));
    rotateButton.hidden = mode === PREVIEW_MODE.DESKTOP;
    fontScale.setAvailable(mode !== PREVIEW_MODE.DESKTOP);
    rotateButton.setAttribute('aria-pressed', String(orient === PREVIEW_ORIENT.LANDSCAPE));
    rotateButton.title = orient === PREVIEW_ORIENT.LANDSCAPE ? 'Rotate to portrait' : 'Rotate to landscape';
  };

  const applyPreview = () => {
    localStorage.setItem(STORAGE_KEYS.mode, mode);
    localStorage.setItem(STORAGE_KEYS.orient, orient);
    showState();
    setPreviewMode(mode, orient);
  };

  const selectView = (view) => {
    if (view === mode) return;

    mode = view;
    if (mode === PREVIEW_MODE.DESKTOP) orient = PREVIEW_ORIENT.PORTRAIT;
    applyPreview();
  };

  const rotate = () => {
    orient = orient === PREVIEW_ORIENT.LANDSCAPE ? PREVIEW_ORIENT.PORTRAIT : PREVIEW_ORIENT.LANDSCAPE;
    applyPreview();
  };

  setState('previewOrient', orient);
  setState('previewMode', mode);
  showState();

  viewButtons.forEach((button) => button.addEventListener('click', () => selectView(button.dataset.view)));
  rotateButton.addEventListener('click', rotate);
  setupFullscreen(deviceBar.querySelector('#device_fullscreen'));
  setupDragging(deviceBar, deviceBar.querySelector('.device-bar__handle'));
};
