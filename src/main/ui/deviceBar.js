import { PREVIEW_MODE, PREVIEW_ORIENT, setPreviewMode } from '@/main/rendering/preview.js';
import { initialUrlParams } from '@/utils/urlState.js';

const STORAGE_KEYS = {
  mode: 'constructor_preview_mode',
  orient: 'constructor_preview_orient',
  fullscreen: 'constructor_preview_fullscreen',
};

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

export const setupDeviceBar = ({ deviceBar }, setState) => {
  const viewButtons = [...deviceBar.querySelectorAll('[data-view]')];
  const rotateButton = deviceBar.querySelector('#device_rotate');
  let { mode, orient } = readInitialPreview();

  const showState = () => {
    viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === mode)));
    rotateButton.hidden = mode === PREVIEW_MODE.DESKTOP;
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
};
