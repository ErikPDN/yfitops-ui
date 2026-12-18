import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useLoginMutation } from "../hooks/useLoginMutation";
import { loginSchema, type LoginSchema } from "../schemas/login";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const { mutate: login, isPending } = useLoginMutation();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginSchema) => {
    login(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col justify-center max-w-md gap-3 xl:gap-4 xl:p-6"
    >
      <div className="flex flex-col gap-1">
        <label
          htmlFor="identifier"
          className="text-sm font-semibold text-white"
        >
          Username or Email
        </label>
        <input
          id="identifier"
          type="text"
          autoComplete="identifier"
          placeholder="Write your username or email"
          className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
          {...register("identifier")}
        />

        {errors.identifier && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.identifier.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-semibold text-white">
          Password
        </label>

        <div className="relative flex items-center">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Digite sua senha"
            aria-label="Senha"
            className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("password")}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-600 hover:text-zinc-500 focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {errors.password && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-accent text-zinc-950 w-full mt-2 rounded-full p-3 font-bold transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
      >
        Log in
      </button>

      <div className="flex justify-center mt-1.5">
        <span className="text-sm text-muted">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-white font-medium hover:underline cursor-pointer hover:text-accent"
          >
            Sign up
          </Link>
        </span>
      </div>
    </form>
  );
};
