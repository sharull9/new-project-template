import { httpClient } from "@/lib/api";
import type {
  RegisterSendOtpRequest,
  RegisterSendOtpResponse,
} from "@/modules/auth/api/register-send-otp/type";

export const registerSendOtpFunction = async (
  data: RegisterSendOtpRequest
): Promise<RegisterSendOtpResponse> => {
  return (await httpClient.post("/auth/register/send-otp", data)).data;
};
