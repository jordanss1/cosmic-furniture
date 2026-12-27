import Icon from "@/components/ui/icon";

const Socials = () => {
  return (
    <div className="flex gap-4 *:cursor-pointer *:text-cosmic-white-1 *:transition-all *:delay-150 *:duration-150 *:hover:scale-110 *:hover:text-cosmic-blue-1">
      <Icon size={22} name="insta" alt="Instagram" />
      <Icon size={22} name="facebook" alt="Facebook" />
      <Icon size={22} name="linkedin" alt="LinkedIn" />
    </div>
  );
};

export default Socials;
