import React, { useRef, useState } from 'react';

import { Icon } from './Icon.jsx';

const HANDLE_WIDTH = 40;
const CONFIRM_AT = 0.95;
const KEYBOARD_STEP = 0.25;
const DONE_ANIMATION_MS = 600;

const clamp = (value) => Math.min(1, Math.max(0, value));

export function SlideToClear({ label, onClear }) {
  const trackRef = useRef(null);
  const [position, setPosition] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);

  const finish = () => {
    setPosition(1);
    setDone(true);
    setTimeout(onClear, DONE_ANIMATION_MS);
  };

  const drag = (event) => {
    if (!dragging) return;
    const { left, width } = trackRef.current.getBoundingClientRect();
    setPosition(clamp((event.clientX - left - HANDLE_WIDTH / 2) / (width - HANDLE_WIDTH)));
  };

  const release = () => {
    if (!dragging) return;
    setDragging(false);
    if (position >= CONFIRM_AT) finish();
    else setPosition(0);
  };

  const cancel = () => {
    setDragging(false);
    setPosition(0);
  };

  const moveWithKeyboard = (event) => {
    if (done || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const next = clamp(position + (event.key === 'ArrowRight' ? KEYBOARD_STEP : -KEYBOARD_STEP));
    if (next === 1) finish();
    else setPosition(next);
  };

  return (
    <div
      ref={trackRef}
      className={`slide-to-clear${dragging ? ' is-dragging' : ''}${done ? ' is-done' : ''}`}
      style={{ '--position': position, '--handle': `${HANDLE_WIDTH}px` }}
    >
      <span className="slide-to-clear__fill" />
      <span className="slide-to-clear__label">{done ? 'Cleared' : label}</span>
      <span
        className="slide-to-clear__handle"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position * 100)}
        onPointerDown={(event) => {
          if (done) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={cancel}
        onKeyDown={moveWithKeyboard}
        onBlur={() => !done && setPosition(0)}
      >
        <Icon name={position > 0 ? 'trash-2' : 'chevrons-right'} size={18} />
      </span>
    </div>
  );
}
