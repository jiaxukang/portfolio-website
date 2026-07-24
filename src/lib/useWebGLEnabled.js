import { useEffect, useState } from 'react';

const checkWebGLSupport = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
};

export const useWebGLEnabled = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const smallScreen = window.matchMedia('(max-width: 768px)').matches;
    const lowDpr = window.devicePixelRatio < 1;

    setEnabled(
      !reducedMotion && !coarsePointer && !smallScreen && !lowDpr && checkWebGLSupport()
    );
  }, []);

  return enabled;
};
