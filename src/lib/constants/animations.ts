export const animationDurations = {
  fast: 0.35,
  normal: 0.9,
  slow: 1.4,
} as const;

export const animationDelays = {
  none: 0,
  short: 0.2,
  medium: 0.4,
} as const;

export const animationDistances = {
  small: 12,
  medium: 20,
  large: 32,
} as const;

export const animationEasings = {
  standard: "easeOut",
  smooth: "easeInOut",
  editorial: [0.22, 1, 0.36, 1],
} as const;

export const menuAnimations = {
  stagger: 0.1,
  iconDuration: 0.15,
  distance: 8,
  initialOpacity: 0.85,
} as const;
