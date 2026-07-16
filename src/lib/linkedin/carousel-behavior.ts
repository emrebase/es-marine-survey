export const LINKEDIN_CAROUSEL_AUTOPLAY_MS = 5_500;
export const LINKEDIN_CAROUSEL_CLONE_COUNT = 3;

export type LoopingSlide<T> = {
  item: T;
  logicalIndex: number;
  isClone: boolean;
  key: string;
};

export type AutoplayState = {
  prefersReducedMotion: boolean;
  userPaused: boolean;
  interactionPaused: boolean;
  tabHidden: boolean;
  inViewport: boolean;
  itemCount: number;
};

function positiveModulo(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

export function getLinkedInProgressLabel(activeIndex: number, itemCount: number) {
  if (itemCount <= 0) {
    return "0 / 0";
  }

  return `${positiveModulo(activeIndex, itemCount) + 1} / ${itemCount}`;
}

export function getLogicalIndexFromVisualIndex(
  visualIndex: number,
  itemCount: number,
  cloneCount = LINKEDIN_CAROUSEL_CLONE_COUNT,
) {
  if (itemCount <= 0) {
    return 0;
  }

  return positiveModulo(visualIndex - cloneCount, itemCount);
}

export function getRealVisualIndex(
  logicalIndex: number,
  itemCount: number,
  cloneCount = LINKEDIN_CAROUSEL_CLONE_COUNT,
) {
  if (itemCount <= 0) {
    return 0;
  }

  return cloneCount + positiveModulo(logicalIndex, itemCount);
}

export function createLoopingLinkedInSlides<T extends { id: string }>(
  items: readonly T[],
  cloneCount = LINKEDIN_CAROUSEL_CLONE_COUNT,
): Array<LoopingSlide<T>> {
  if (!items.length) {
    return [];
  }

  const safeCloneCount = Math.min(cloneCount, items.length);
  const leadingClones = items.slice(-safeCloneCount).map((item, index) => ({
    item,
    logicalIndex: items.length - safeCloneCount + index,
    isClone: true,
    key: `clone-start-${item.id}`,
  }));
  const realSlides = items.map((item, index) => ({
    item,
    logicalIndex: index,
    isClone: false,
    key: `real-${item.id}`,
  }));
  const trailingClones = items.slice(0, safeCloneCount).map((item, index) => ({
    item,
    logicalIndex: index,
    isClone: true,
    key: `clone-end-${item.id}`,
  }));

  return [...leadingClones, ...realSlides, ...trailingClones];
}

export function getRealSlideCount<T>(slides: ReadonlyArray<LoopingSlide<T>>) {
  return slides.filter((slide) => !slide.isClone).length;
}

export function shouldAutoplayLinkedInCarousel(state: AutoplayState) {
  return (
    state.itemCount > 1 &&
    !state.prefersReducedMotion &&
    !state.userPaused &&
    !state.interactionPaused &&
    !state.tabHidden &&
    state.inViewport
  );
}
