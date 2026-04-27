import { httpClient } from "@/lib/api";
import type {
  ForgotPasswordResetRequest,
  ForgotPasswordResetResponse,
} from "@/modules/auth/api/forgot-password-reset/type";

export const forgotPasswordResetFunction = async (
  data: ForgotPasswordResetRequest
): Promise<ForgotPasswordResetResponse> => {
  const { confirmPassword: _confirmPassword, password, ...rest } = data;

  return (
    await httpClient.post("/auth/forgot-password/reset", {
      ...rest,
      newPassword: password,
    })
  ).data;
};
