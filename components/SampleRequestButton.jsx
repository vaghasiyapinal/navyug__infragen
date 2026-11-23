'use client';

import { OPEN_SAMPLE_REQUEST_EVENT } from './SampleRequestModal';

export default function SampleRequestButton({ className = 'btn btn-secondary', style, children = 'Sample Request', onClick }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(e) => {
        onClick?.(e);
        window.dispatchEvent(new Event(OPEN_SAMPLE_REQUEST_EVENT));
      }}
    >
      {children}
    </button>
  );
}
