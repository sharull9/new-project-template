import { httpClient } from "@/lib/api";
import type {
  RegisterResendOtpRequest,
  RegisterResendOtpResponse,
} from "@/modules/auth/api/register-resend-otp/type";

export const registerResendOtpFunction = async (
  data: RegisterResendOtpRequest
): Promise<RegisterResendOtpResponse> => {
  return (await httpClient.post("/auth/register/resend-otp", data)).data;
};
