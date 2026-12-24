import HeaderSpacer from "@/components/layout/header/HeaderSpacer";

const CategoryFallback = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading category"
      className="flex flex-1 flex-col items-center justify-center bg-black font-sans"
    >
      <span className="sr-only">Loading category</span>
      <HeaderSpacer />

      <div
        aria-hidden="true"
        className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start sm:py-36"
      >
        <div className="relative flex w-full flex-1 flex-col items-center gap-16">
          <div className="flex flex-col items-center gap-8 sm:gap-12">
            <div className="h-4 w-36 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
            <div className="flex flex-col items-center gap-3.5">
              <div className="h-10 w-52 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
              <div className="h-1 w-8/10 bg-cosmic-white-1/10" />
            </div>
            <div className="flex max-w-4xl flex-col items-center gap-2">
              <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
              <div className="h-4 w-64 max-w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
            </div>
          </div>

          <div className="relative flex min-h-20 w-full items-center justify-center gap-8 py-6">
            <div className="h-10 w-32 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
            <div className="h-10 w-32 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
          </div>

          <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 lg:gap-4 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="mx-auto flex h-full w-full max-w-140 flex-col overflow-hidden rounded-xl"
              >
                <div className="aspect-40/39 w-full animate-pulse rounded-t-xl bg-cosmic-white-1/10 motion-reduce:animate-none" />
                <div className="flex flex-col items-center gap-4 rounded-b-lg bg-[#0E0E0E] p-3 xs:p-5 sm:gap-6">
                  <div className="h-5 w-36 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-4 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-4 w-3/4 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="h-6 w-20 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFallback;
