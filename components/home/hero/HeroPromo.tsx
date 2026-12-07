import Image from "next/image";

const firstImageStyle = {
  filter: "brightness(0.85) contrast(1.2) saturate(0.7) hue-rotate(-160deg)",
};
const secondImageStyle = {
  filter: "brightness(0.85) contrast(1.2) saturate(0.9) hue-rotate(-10deg)",
  transform: "perspective(1200px) rotateY(-6deg) scale(0.9)",
};

const thirdImageStyle = {
  filter: "brightness(.9) contrast(1) saturate(1.2) hue-rotate(-30deg)",
};

const HeroPromo = () => {
  return (
    <div className="relative mx-auto w-full max-w-287 flex-1">
      <div className="absolute bottom-0 -left-24 z-10">
        <div
          aria-hidden="true"
          className="absolute -bottom-10 left-10 z-0 h-1/2 w-full bg-black/80 blur-xl"
        />
        <Image
          priority
          width={444}
          height={401}
          className="relative z-10 h-auto -scale-x-100 lg:w-120 xl:w-140"
          src={`${process.env.MEDIA_URL}/chairs/starsoft/svg/promo1.webp`}
          alt=""
        />
      </div>

      <div className="absolute bottom-70 left-1/2 z-0 -translate-x-1/2 translate-y-4">
        <div
          aria-hidden="true"
          className="absolute -bottom-10 left-20 z-0 h-1/2 w-2/3 bg-black/70 blur-2xl"
        />
        <Image
          priority
          width={444}
          height={401}
          className="relative z-10 h-auto w-100 translate-x-6"
          src={`${process.env.MEDIA_URL}/chairs/starthrone-elite/svg/promo1.webp`}
          alt=""
        />
      </div>

      <div className="absolute -right-4 bottom-14 z-10">
        <div
          aria-hidden="true"
          className="absolute -bottom-5 left-20 z-0 h-1/2 w-3/4 bg-black/80 blur-2xl"
        />
        <Image
          priority
          width={444}
          height={401}
          className="relative z-10 h-auto -scale-x-100 lg:w-110 xl:w-105"
          src={`${process.env.MEDIA_URL}/chairs/starthrone/svg/promo1.webp`}
          alt=""
        />
      </div>
    </div>
  );
};

export default HeroPromo;
