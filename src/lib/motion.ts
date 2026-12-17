export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  spring: { type: "spring", stiffness: 160, damping: 22, mass: 0.8 } as const,
  springSoft: { type: "spring", stiffness: 100, damping: 26 } as const,
};

export const stagger = {
  fast: 0.04,
  base: 0.06,
  slow: 0.09,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.outExpo } },
};
