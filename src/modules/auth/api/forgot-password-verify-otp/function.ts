import { httpClient } from "@/lib/api";
import type {
  ForgotPasswordVerifyOtpRequest,
  ForgotPasswordVerifyOtpResponse,
} from "@/modules/auth/api/forgot-password-verify-otp/type";

export const forgotPasswordVerifyOtpFunction = async (
  data: ForgotPasswordVerifyOtpRequest
): Promise<ForgotPasswordVerifyOtpResponse> => {
  return (await httpClient.post("/auth/forgot-password/verify-otp", data)).data;
};
