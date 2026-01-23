import { cn } from "../../../lib/utils";

const AboutCard = ({ children, className, variant = "default" }) => {
  const variants = {
    default: "bg-white/5 border-white/10 hover:border-indigo-500/50",
    primary: "bg-indigo-600 border-transparent",
    dark: "bg-zinc-900/50 border-white/5"
  };

  return (
    <div className={cn(
      "p-8 rounded-2xl border transition-all duration-300", 
      variants[variant],
      className
    )}>
      {children}
    </div>
  );
};

export default AboutCard;