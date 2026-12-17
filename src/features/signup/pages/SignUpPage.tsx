import { SignUpForm } from "../components/SignUpForm";
import { AuthSidebar } from "../../../components/AuthSidebar";

export default function SignUpPage() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[2fr_3fr]">
      <AuthSidebar />
      <main className="space-y-6 flex flex-col min-w-0 items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12">
        <h1 className="text-3xl font-extrabold">Create an account</h1>
        <SignUpForm />
      </main>
    </div>
  );
}
