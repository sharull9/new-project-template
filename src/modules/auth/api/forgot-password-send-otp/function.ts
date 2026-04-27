import { httpClient } from "@/lib/api";
import type {
  ForgotPasswordSendOtpRequest,
  ForgotPasswordSendOtpResponse,
} from "@/modules/auth/api/forgot-password-send-otp/type";

export const forgotPasswordSendOtpFunction = async (
  data: ForgotPasswordSendOtpRequest
): Promise<ForgotPasswordSendOtpResponse> => {
  return (await httpClient.post("/auth/forgot-password/send-otp", data)).data;
};
