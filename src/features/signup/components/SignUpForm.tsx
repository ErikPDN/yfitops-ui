import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { signUpSchema, type SignUpSchema } from "../schemas/signup";
import { zodResolver } from "@hookform/resolvers/zod";
import { getPasswordStrength } from "../../../utils/get-password-strength";
import { Eye, EyeOff } from "lucide-react";
import { useSignUpMutation } from "../hooks/useSignUpMutations";

const strenghtPassword = [
  { label: "Weak", color: "bg-red-500" },
  { label: "Medium", color: "bg-yellow-500" },
  { label: "Strong", color: "bg-green-500" },
  { label: "Very Strong", color: "bg-blue-500" },
];

export const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const { mutate: signUp, isPending } = useSignUpMutation();

  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
  });

  const watchPassword = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const strength = getPasswordStrength(watchPassword);
  const level = Math.min(Math.max(strength, 1), 4);
  const { label, color } = strenghtPassword[level - 1];

  const onSubmit = (data: SignUpSchema) => {
    signUp(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col justify-center max-w-md gap-3 xl:gap-4 xl:p-6"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="username" className="text-sm font-semibold text-white">
          Username
        </label>
        <input
          id="username"
          type="text"
          autoComplete="username"
          placeholder="your_username"
          className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
          {...register("username")}
        />

        {errors.username && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.username.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-semibold text-white">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="your.email@example.com"
          className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
          {...register("email")}
        />

        {errors.email && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-semibold text-white">
          Password
        </label>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Digite sua senha"
          aria-label="Senha"
          className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
          {...register("password")}
        />

        {watchPassword && (
          <>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`h-1 w-full rounded-full transition-colors duration-200 ${
                    n <= level ? color : "bg-zinc-300"
                  }`}
                />
              ))}
            </div>
            <div className="mt-1 flex justify-between gap-2 text-xs">
              <span className="text-zinc-700">
                Minimum 8 characters, including uppercase, number, and special
                character
              </span>
              <span className="font-medium whitespace-nowrap text-zinc-700">
                {label}
              </span>
            </div>
          </>
        )}

        {errors.password && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="confirm-password"
          className="text-sm font-semibold text-white"
        >
          Confirm Password
        </label>

        <div className="relative flex items-center">
          <input
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Digite sua senha"
            aria-label="Senha"
            className="bg-surface w-full rounded-md border border-zinc-50/10 p-3 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("confirmPassword")}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-600 hover:text-zinc-500 focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {errors.confirmPassword && (
          <span className="text-sm text-red-500 mt-0.5">
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-accent text-zinc-950 w-full mt-2 rounded-full p-3 font-bold transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
      >
        Sign Up
      </button>

      <div className="flex justify-center mt-1.5">
        <span className="text-sm text-muted">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-white font-medium hover:underline cursor-pointer hover:text-accent"
          >
            Log in
          </Link>
        </span>
      </div>
    </form>
  );
};
