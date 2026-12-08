import { PREVIEW_MODE, PREVIEW_ORIENT, setPreviewMode } from '@/main/rendering/preview.js';
import { initialUrlParams } from '@/utils/urlState.js';

const STORAGE_KEYS = {
  mode: 'constructor_preview_mode',
  orient: 'constructor_preview_orient',
  fullscreen: 'constructor_preview_fullscreen',
  barPosition: 'constructor_device_bar_position',
};

const POSITIONED_CLASS = 'is-positioned';
const DRAGGING_CLASS = 'is-dragging';
const VIEWPORT_MARGIN = 8;

const FULLSCREEN_CLASS = 'preview-fullscreen';
const FULLSCREEN_ICONS = { on: '/icons/minimize.svg', off: '/icons/maximize.svg' };
const OPEN_OVERLAY_SELECTOR = '#panel.open, .custom-select-wrapper.is-open, .swal2-container';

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

const readStoredPosition = () => {
  try {
    const position = JSON.parse(localStorage.getItem(STORAGE_KEYS.barPosition));
    return Number.isFinite(position?.left) && Number.isFinite(position?.top) ? position : null;
  } catch {
    return null;
  }
};

const setupDragging = (bar, handle) => {
  const clamp = (value, max) => Math.min(Math.max(value, VIEWPORT_MARGIN), Math.max(VIEWPORT_MARGIN, max));

  const placeAt = (left, top) => {
    const { width, height } = bar.getBoundingClientRect();
    const position = {
      left: clamp(left, window.innerWidth - width - VIEWPORT_MARGIN),
      top: clamp(top, window.innerHeight - height - VIEWPORT_MARGIN),
    };

    bar.classList.add(POSITIONED_CLASS);
    bar.style.left = `${position.left}px`;
    bar.style.top = `${position.top}px`;
    return position;
  };

  const resetPosition = () => {
    bar.classList.remove(POSITIONED_CLASS);
    bar.style.left = '';
    bar.style.top = '';
    localStorage.removeItem(STORAGE_KEYS.barPosition);
  };

  const keepInViewport = () => {
    if (!bar.classList.contains(POSITIONED_CLASS)) return;
    const stored = readStoredPosition();
    if (stored) placeAt(stored.left, stored.top);
  };

  const startDrag = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();

    const rect = bar.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    let position = placeAt(rect.left, rect.top);

    const move = (moveEvent) => {
      position = placeAt(moveEvent.clientX - offsetX, moveEvent.clientY - offsetY);
    };

    const stop = () => {
      bar.classList.remove(DRAGGING_CLASS);
      handle.releasePointerCapture(event.pointerId);
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', stop);
      handle.removeEventListener('pointercancel', stop);
      localStorage.setItem(STORAGE_KEYS.barPosition, JSON.stringify(position));
    };

    bar.classList.add(DRAGGING_CLASS);
    handle.setPointerCapture(event.pointerId);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  };

  const stored = readStoredPosition();
  if (stored) placeAt(stored.left, stored.top);

  handle.addEventListener('pointerdown', startDrag);
  handle.addEventListener('dblclick', resetPosition);
  window.addEventListener('resize', keepInViewport);
};

export const setupDeviceBar = ({ deviceBar }, setState) => {
  const viewButtons = [...deviceBar.querySelectorAll('[data-view]')];
  const rotateButton = deviceBar.querySelector('#device_rotate');
  let { mode, orient } = readInitialPreview();

  const showState = () => {
    viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === mode)));
    rotateButton.hidden = mode === PREVIEW_MODE.DESKTOP;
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
