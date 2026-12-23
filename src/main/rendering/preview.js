import { getState, setState } from '@/main/state/appState.js';

export const PREVIEW_MODE = { DESKTOP: 'desktop', TABLET: 'tablet', MOBILE: 'mobile' };
export const PREVIEW_ORIENT = { PORTRAIT: 'portrait', LANDSCAPE: 'landscape' };

export const FONT_SCALE_MODE = { TEXT: 'text', PAGE: 'page' };
export const FONT_SCALES = [100, 115, 130, 150, 200];
export const DEFAULT_FONT_SCALE = 100;

export const PREVIEW_SIZES = {
  [PREVIEW_MODE.TABLET]: { width: 820, height: 1180 },
  [PREVIEW_MODE.MOBILE]: { width: 390, height: 844 },
};

const PREVIEW_ROOT_SELECTOR = '#app-content';

// Poppins is the live pages' base font, so an explicit font-family (arial, ...) stands out in the preview
const BASE_FONT_HEAD = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">',
  "<style>html{font-family:'Poppins',sans-serif}</style>",
].join('');

const MODE_TITLES = { [PREVIEW_MODE.TABLET]: 'Tablet preview', [PREVIEW_MODE.MOBILE]: 'Mobile preview' };

let previewClickHandler = null;

export function setPreviewClickHandler(handler) {
  previewClickHandler = handler;
}

const handlePreviewClick = (event) => previewClickHandler?.(event);

export function getFrameSize(mode, orient) {
  const size = PREVIEW_SIZES[mode];
  if (!size) return null;

  return orient === PREVIEW_ORIENT.LANDSCAPE ? { width: size.height, height: size.width } : size;
}

function executeScripts(rootElement) {
  rootElement.querySelectorAll('script').forEach((oldScript) => {
    const newScript = document.createElement('script');

    for (const attribute of oldScript.attributes) {
      newScript.setAttribute(attribute.name, attribute.value);
    }

    newScript.text = oldScript.textContent || '';
    oldScript.replaceWith(newScript);
  });
}

function toFrameDocument(html) {
  const headOpeningTag = /<head[^>]*>/i;

  if (/^\s*<!doctype/i.test(html)) {
    return headOpeningTag.test(html)
      ? html.replace(headOpeningTag, (tag) => tag + BASE_FONT_HEAD)
      : BASE_FONT_HEAD + html;
  }

  return [
    '<!doctype html><html><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    BASE_FONT_HEAD,
    `</head><body style="margin:0">${html}</body></html>`,
  ].join('');
}

// the iframe never scrolls itself (#app does), so its height follows the content; the device height is the minimum
function fitFrameToContent(frame, minHeight) {
  const frameDocument = frame.contentDocument;
  const frameWindow = frame.contentWindow;
  if (!frameDocument || !frameWindow) return;

  const setHeight = () => {
    const contentHeight = Math.ceil(frameDocument.documentElement.getBoundingClientRect().height);
    frame.style.height = `${Math.max(contentHeight, minHeight)}px`;
  };

  setHeight();
  new frameWindow.ResizeObserver(setHeight).observe(frameDocument.documentElement);
}

// like Android WebView text zoom: only font sizes grow, widths, images and paddings stay
function scaleTextOnly(frameDocument, factor) {
  const frameWindow = frameDocument.defaultView;
  const elements = [...frameDocument.body.querySelectorAll('*')];

  // read everything first, otherwise inherited sizes would be scaled twice
  const originals = elements.map((element) => {
    const { fontSize, lineHeight } = frameWindow.getComputedStyle(element);
    return { fontSize: parseFloat(fontSize), lineHeight: lineHeight.endsWith('px') ? parseFloat(lineHeight) : null };
  });

  elements.forEach((element, index) => {
    const { fontSize, lineHeight } = originals[index];
    element.style.setProperty('font-size', `${fontSize * factor}px`, 'important');
    if (lineHeight !== null) element.style.setProperty('line-height', `${lineHeight * factor}px`, 'important');
  });
}

function applyFontScale(frame) {
  const frameDocument = frame.contentDocument;
  const scale = getState('previewFontScale') ?? DEFAULT_FONT_SCALE;
  if (!frameDocument?.body || scale === DEFAULT_FONT_SCALE) return;

  const factor = scale / 100;

  if (getState('previewFontMode') === FONT_SCALE_MODE.PAGE) {
    frameDocument.documentElement.style.zoom = String(factor);
  } else {
    scaleTextOnly(frameDocument, factor);
  }
}

function renderInFrame(root, html, mode, size) {
  const frame = document.createElement('iframe');
  frame.className = 'preview-frame';
  frame.title = MODE_TITLES[mode];
  frame.scrolling = 'no';
  frame.style.width = `${size.width}px`;
  frame.style.height = `${size.height}px`;
  frame.addEventListener('load', () => {
    frame.contentDocument.addEventListener('click', handlePreviewClick, true);
    applyFontScale(frame);
    fitFrameToContent(frame, size.height);
  });
  frame.srcdoc = toFrameDocument(html);

  root.replaceChildren(frame);
}

function renderInline(root, html) {
  root.innerHTML = html;
  // added again on every render, the browser keeps one
  root.addEventListener('click', handlePreviewClick, true);
  executeScripts(root);
}

export function showPreview(html, root = document.querySelector(PREVIEW_ROOT_SELECTOR)) {
  if (!root) return;

  const mode = getState('previewMode');
  const size = getFrameSize(mode, getState('previewOrient'));

  if (size) {
    renderInFrame(root, html, mode, size);
  } else {
    renderInline(root, html);
  }
}

export function setPreviewMode(mode, orient = PREVIEW_ORIENT.PORTRAIT) {
  setState('previewOrient', orient);
  setState('previewMode', mode);

  const renderedHtml = getState('html');
  if (renderedHtml) showPreview(renderedHtml);
}

export function setPreviewFontScale(scale, fontMode) {
  setState('previewFontMode', fontMode);
  setState('previewFontScale', scale);

  const renderedHtml = getState('html');
  if (renderedHtml && getFrameSize(getState('previewMode'), getState('previewOrient'))) showPreview(renderedHtml);
}
