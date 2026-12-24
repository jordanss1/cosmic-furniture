import HeaderSpacer from "@/components/layout/header/HeaderSpacer";

const ProductFallback = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading product"
      className="flex flex-1 flex-col items-center justify-center bg-black font-sans"
    >
      <span className="sr-only">Loading product</span>
      <HeaderSpacer />

      <div
        aria-hidden="true"
        className="container-site-pdp flex w-full flex-1 flex-col items-center justify-between py-6 sm:items-start"
      >
        <div className="flex w-full min-w-0 flex-col gap-6 pb-32">
          <div className="h-4 w-44 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-6">
            <div className="flex min-w-0 flex-col-reverse gap-2 lg:flex-1 lg:flex-row">
              <div className="hidden w-24 shrink-0 flex-col gap-1.5 lg:flex">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="aspect-73/54 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none"
                  />
                ))}
              </div>
              <div className="aspect-585/777 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none sm:aspect-777/549 lg:aspect-585/777 lg:flex-1" />
            </div>

            <div className="w-full lg:w-[clamp(23rem,35%,29rem)] lg:max-w-116 lg:min-w-92 lg:flex-none">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col">
                  <div className="mb-5 h-7 w-24 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="mb-6 flex flex-col gap-2">
                    <div className="h-3 w-28 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                    <div className="h-8 w-56 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  </div>
                  <div className="mb-4 flex flex-col gap-2">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <div
                        key={index}
                        className="h-4 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none"
                      />
                    ))}
                  </div>
                  <div className="mb-5 h-6 w-24 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  <div className="flex gap-4">
                    <div className="h-12 w-32 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                    <div className="h-12 flex-1 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  </div>
                </div>

                <div className="h-px w-full bg-cosmic-white-1/10" />

                <div className="flex flex-col gap-4">
                  <div className="mb-4 h-5 w-36 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-8 w-full animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFallback;
