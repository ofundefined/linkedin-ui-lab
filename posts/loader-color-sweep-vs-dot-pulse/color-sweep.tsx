import React from 'react';
import './loader.css';

export function ColorSweepLoader() {
  return (
    <div className="loader-frame">
      <div className="loader-sweep" aria-label="Loading content" role="status" />
    </div>
  );
}
