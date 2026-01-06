export const lerp = (start, end, factor) => start + (end - start) * factor;
export const clamp = (num, min, max) => Math.min(Math.max(num, min), max);