import { SignUpForm } from "../components/SignUpForm";
import { AnimatedEqualizer } from "../components/AnimatedEqualizer";
import { EighthNoteIcon } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[2fr_3fr]">
      <aside className="hidden flex-col justify-between bg-surface p-8 lg:flex xl:p-12">
        <div className="flex items-center gap-2">
          <EighthNoteIcon size={32} />
          <span className="text-3xl font-extrabold">yfitops</span>
        </div>

        <h2 className="text-3xl font-extrabold leading-tight xl:text-5xl">
          Your music continues from where it left off
        </h2>

        <AnimatedEqualizer />
      </aside>
      <main className="space-y-6 flex flex-col min-w-0 items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12">
        <h1 className="text-3xl font-extrabold">Create an account</h1>
        <SignUpForm />
      </main>
    </div>
  );
}
