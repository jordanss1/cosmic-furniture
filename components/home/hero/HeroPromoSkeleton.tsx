const skeletonPositions = [
  {
    wrapperClassName:
      "bottom-92 -left-4 xs:bottom-80 sm:bottom-64 md:bottom-48 md:-left-10 lg:-bottom-8 lg:-left-20 xl:bottom-0 2xl:-left-50",
    sizeClassName: "w-76 xs:w-86 sm:w-100 md:w-105 lg:w-136 xl:w-140 2xl:w-160",
  },
  {
    wrapperClassName:
      "bottom-148 left-32 z-10 translate-y-4 xs:bottom-132 xs:left-[45%] sm:bottom-124 md:bottom-104 lg:bottom-84 lg:left-[48%] lg:-translate-x-1/2 xl:bottom-80 xl:left-1/2 2xl:bottom-82",
    sizeClassName: "w-60 translate-x-6 xs:w-90 lg:w-112 2xl:w-115",
  },
  {
    wrapperClassName:
      "-right-8 bottom-12 z-10 xs:bottom-4 sm:-bottom-8 lg:right-0 lg:bottom-20 xl:-right-14 xl:bottom-14 2xl:-right-18 2xl:bottom-20",
    sizeClassName: "w-90 xs:w-100 sm:w-108 lg:w-98 xl:w-110 2xl:w-115",
  },
];

const HeroPromoSkeleton = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading featured chairs"
      className="relative mx-auto min-h-232 w-full max-w-204 flex-1 sm:min-h-224 md:min-h-204 lg:min-h-204 lg:max-w-240 xl:min-h-204 xl:max-w-287 2xl:min-h-192"
    >
      <span className="sr-only">Loading featured chairs</span>

      <div aria-hidden="true" className="absolute inset-0">
        {skeletonPositions.map((position, index) => (
          <div key={index} className={`absolute ${position.wrapperClassName}`}>
            <div
              className={`aspect-[444/401] animate-pulse rounded-3xl bg-cosmic-white-1/10 motion-reduce:animate-none ${position.sizeClassName}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroPromoSkeleton;
