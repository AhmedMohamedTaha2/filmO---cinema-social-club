export const FADE_SLIDE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const HOVER_SCALE = {
  initial: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};
