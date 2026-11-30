import Icon from "@/components/ui/icon";

const Socials = () => {
  return (
    <div className="flex gap-4 *:text-cosmic-white-1 *:cursor-pointer *:duration-150 *:delay-150 *:transition-all *:hover:text-cosmic-blue-1 *:hover:scale-110">
      <Icon size={22} name="insta" />
      <Icon size={22} name="facebook" />
      <Icon size={22} name="linkedin" />
    </div>
  );
};

export default Socials;
