export type CarouselPillControlItem = {
  id: string;
  label: string;
};

export type ContentCarouselControls<T> = {
  items: T[];
  activeIndex: number;
  goTo: (index: number) => void;
};
