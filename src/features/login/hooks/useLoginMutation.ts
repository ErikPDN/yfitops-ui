import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../lib/store/auth-store";
import { getErrorMessage } from "../../../utils/get-error-message";
import { toast } from "sonner";
import { login } from "../api";

export const useLoginMutation = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: login,
    onSuccess: ({ user, accessToken }) => {
      setSession(user, accessToken);
      navigate("/");
    },
    onError: (error) => {
      toast.error(
        getErrorMessage(
          error,
          "An error occurred while logging in. Please try again later.",
        ),
      );
    },
  });
};
