import HeaderSpacer from "@/components/layout/header/HeaderSpacer";

const PageFallback = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading page"
      className="flex min-h-svh w-full flex-1 flex-col items-center bg-black font-sans"
    >
      <span className="sr-only">Loading page</span>
      <HeaderSpacer />

      <div
        aria-hidden="true"
        className="container-site flex w-full flex-1 items-center justify-center py-20"
      >
        <div className="flex flex-col items-center gap-6">
          <div className="size-8 animate-spin rounded-full border-2 border-cosmic-white-1/20 border-t-cosmic-blue-1 motion-reduce:animate-pulse" />
          <div className="h-3 w-36 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
};

export default PageFallback;
