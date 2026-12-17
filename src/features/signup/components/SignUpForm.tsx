export const SignUpForm = () => {
  return (
    <form className="flex w-full flex-col justify-center max-w-md gap-3 xl:gap-4 xl:p-6">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-semibold text-white">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="your.email@example.com"
          className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
    </form>
  );
};
