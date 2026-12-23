import { cn } from "@/lib/utils";

const skeletonWidths = ["w-28", "w-16", "w-14", "w-12"];

const NavLinksSkeleton = ({ className }: { className?: string }) => {
  return (
    <nav aria-hidden="true" className={cn("hidden lg:block", className)}>
      <div className="flex gap-12 font-sans">
        {skeletonWidths.map((width) => (
          <span
            key={width}
            className={cn(
              "h-5 animate-pulse rounded-md bg-cosmic-white-1/10",
              width,
            )}
          />
        ))}
      </div>
    </nav>
  );
};

export default NavLinksSkeleton;
