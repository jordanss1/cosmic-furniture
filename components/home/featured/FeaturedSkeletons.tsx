type ProductCarouselSkeletonProps = {
  title: string;
};

const cardClassName =
  "animate-pulse overflow-hidden rounded-xl motion-reduce:animate-none";

export const TopCollectionsSkeleton = () => {
  return (
    <section
      aria-label="Top collections"
      aria-busy="true"
      className="flex flex-col gap-12"
    >
      <h2 className="h2 z-10 w-full text-left text-cosmic-white-1">
        Top collections
      </h2>

      <div className="flex flex-col gap-4 sm:hidden" aria-hidden="true">
        <div
          className={`mx-auto min-h-80 w-full max-w-80 rounded-xl bg-cosmic-white-1/10 ${cardClassName}`}
        />
        <div className="mx-auto flex h-11 items-center gap-1.5">
          <span className="block h-6 w-15 rounded-full bg-cosmic-white-1/10" />
          <span className="block h-6 w-7 rounded-full bg-cosmic-white-1/10" />
          <span className="block h-6 w-7 rounded-full bg-cosmic-white-1/10" />
        </div>
      </div>

      <div className="hidden w-full flex-col gap-4 sm:flex" aria-hidden="true">
        <div
          className={`h-100 w-full rounded-xl bg-cosmic-white-1/10 ${cardClassName}`}
        />
        <div className="flex flex-col gap-4 lg:flex-row">
          <div
            className={`h-100 w-full flex-1 rounded-xl bg-cosmic-white-1/10 lg:w-1/2 ${cardClassName}`}
          />
          <div
            className={`h-100 w-full flex-1 rounded-xl bg-cosmic-white-1/10 lg:w-1/2 ${cardClassName}`}
          />
        </div>
      </div>
    </section>
  );
};

export const ProductCarouselSkeleton = ({
  title,
}: ProductCarouselSkeletonProps) => {
  return (
    <section
      aria-label={`Loading ${title}`}
      aria-busy="true"
      className="flex w-full flex-col gap-6"
    >
      <h2 className="h2 mb-6 text-cosmic-white-1">{title}</h2>

      <div
        className="mb-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4"
        aria-hidden="true"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-12 w-full animate-pulse rounded-md border border-cosmic-white-3/30 bg-cosmic-white-1/5 motion-reduce:animate-none sm:h-13 sm:w-28"
          />
        ))}
      </div>

      <div className="relative" aria-hidden="true">
        <div className="flex touch-pan-y gap-4 overflow-hidden">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="w-full max-w-100 flex-[0_0_100%] sm:max-w-none sm:min-w-100 sm:flex-[0_0_400px]"
            >
              <div className="mx-auto flex h-full w-full max-w-110 flex-col overflow-hidden rounded-xl">
                <div
                  className={`aspect-40/39 w-full bg-cosmic-white-1/10 ${cardClassName}`}
                />
                <div className="flex flex-col items-center gap-4 rounded-b-lg bg-[#0E0E0E] p-3 xs:p-5 sm:gap-6">
                  <div className="h-5 w-36 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-4 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-4 w-3/4 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-5 w-20 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-end gap-4" aria-hidden="true">
        <div
          className={`size-12 rounded-full bg-cosmic-white-1/10 ${cardClassName}`}
        />
        <div
          className={`size-12 rounded-full bg-cosmic-white-1/10 ${cardClassName}`}
        />
      </div>
    </section>
  );
};
