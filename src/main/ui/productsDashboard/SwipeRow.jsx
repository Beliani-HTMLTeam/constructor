import React, { useRef, useState } from 'react';

import { Icon } from './Icon.jsx';

const DRAG_START = 6;
const CONFIRM_AT = 72;
const RESISTANCE = 0.25;
const RETURN_MS = 320;

// the row follows the pointer, then gets heavier past the confirm point, or at once when there is nothing to do
function resist(distance, disabled) {
  const free = disabled ? 0 : CONFIRM_AT;
  const length = Math.abs(distance);
  return Math.sign(distance) * (length <= free ? length : free + (length - free) * RESISTANCE);
}

// swipeRight and swipeLeft: { kind, icon, label, disabled, run }
export function SwipeRow({ swipeRight, swipeLeft, children, onClick, ...buttonProps }) {
  const startX = useRef(null);
  const dragged = useRef(false);
  const [offset, setOffset] = useState(0);
  const [side, setSide] = useState('right');
  const [dragging, setDragging] = useState(false);

  const action = side === 'right' ? swipeRight : swipeLeft;
  const confirmed = !action.disabled && Math.abs(offset) >= CONFIRM_AT;

  const start = (event) => {
    if (event.button !== 0) return;
    startX.current = event.clientX;
    dragged.current = false;
  };

  const drag = (event) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;

    if (!dragged.current) {
      if (Math.abs(distance) < DRAG_START) return;
      dragged.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    setSide(distance > 0 ? 'right' : 'left');
    setOffset(resist(distance, (distance > 0 ? swipeRight : swipeLeft).disabled));
  };

  const stop = () => {
    startX.current = null;
    setDragging(false);
    setOffset(0);
  };

  const release = () => {
    if (confirmed) setTimeout(action.run, RETURN_MS);
    stop();
  };

  const runWithKeyboard = (event) => {
    const picked = { ArrowRight: swipeRight, ArrowLeft: swipeLeft }[event.key];
    if (picked && !picked.disabled) picked.run();
  };

  return (
    <div
      className={`swipe-row is-${side} is-${action.kind}${dragging ? ' is-dragging' : ''}${
        confirmed ? ' is-confirmed' : ''
      }`}
      style={{
        '--offset': `${offset}px`,
        '--progress': Math.min(1, Math.abs(offset) / CONFIRM_AT),
        '--return': `${RETURN_MS}ms`,
      }}
    >
      <span className="swipe-row__action" aria-hidden="true">
        <Icon name={action.icon} size={18} />
        {action.label}
      </span>
      <button
        type="button"
        {...buttonProps}
        onPointerDown={start}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={stop}
        onPointerLeave={() => !dragged.current && stop()}
        onKeyDown={runWithKeyboard}
        onClick={() => !dragged.current && onClick()}
      >
        {children}
      </button>
    </div>
  );
}
