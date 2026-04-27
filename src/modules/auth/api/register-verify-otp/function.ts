import { httpClient } from "@/lib/api";
import type {
  RegisterVerifyOtpRequest,
  RegisterVerifyOtpResponse,
} from "@/modules/auth/api/register-verify-otp/type";

export const registerVerifyOtpFunction = async (
  data: RegisterVerifyOtpRequest
): Promise<RegisterVerifyOtpResponse> => {
  return (await httpClient.post("/auth/register/verify-otp", data)).data;
};
