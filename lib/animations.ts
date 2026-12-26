import { Transition } from "framer-motion";

export const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_PREVIEW = {
  stiffness: 240,
  damping: 26,
  mass: 0.55,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.05 as const,
};
