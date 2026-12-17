import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../lib/store/auth-store";
import { useMutation } from "@tanstack/react-query";
import { getErrorMessage } from "../../../utils/get-error-message";
import { toast } from "sonner";
import { signUp } from "../api";

export const useSignUpMutation = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: signUp,
    onSuccess: ({ user, accessToken }) => {
      setSession(user, accessToken);
      navigate("/");
    },
    onError: (error) => {
      toast.error(
        getErrorMessage(
          error,
          "An error occurred while signing up. Please try again later.",
        ),
      );
    },
  });
};
