import React from 'react';
import './loader.css';

export function DotPulseLoader() {
  return (
    <div className="loader-frame loader-dots" aria-label="Loading content" role="status">
      <span />
      <span />
      <span />
    </div>
  );
}
