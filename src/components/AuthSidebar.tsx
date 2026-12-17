import { AnimatedEqualizer } from "../features/signup/components/AnimatedEqualizer";

export const AuthSidebar = () => {
  return (
    <aside className="hidden flex-col justify-between bg-surface p-8 lg:flex xl:p-12">
      <div className="flex items-center gap-2">
        <img src="/yfitops-logo.svg" alt="yfitops" className="h-8 w-8" />
        <span className="text-3xl font-extrabold">yfitops</span>
      </div>

      <h2 className="text-3xl font-extrabold leading-tight xl:text-5xl">
        Your music continues from where it left off
      </h2>

      <AnimatedEqualizer />
    </aside>
  );
};
