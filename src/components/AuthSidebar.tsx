import { AnimatedEqualizer } from "../features/signup/components/AnimatedEqualizer";
import { Logomark } from "./Logomark";

export const AuthSidebar = () => {
  return (
    <aside className="hidden flex-col justify-between bg-surface p-8 lg:flex xl:p-12">
      <Logomark />

      <h2 className="text-3xl font-extrabold leading-tight xl:text-5xl">
        Your music continues from where it left off
      </h2>

      <AnimatedEqualizer />
    </aside>
  );
};
