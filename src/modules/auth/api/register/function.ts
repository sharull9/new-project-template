import { httpClient } from "@/lib/api";
import type {
  RegisterRequest,
  RegisterResponse,
} from "@/modules/auth/api/register/type";

export const registerFunction = async (
  data: RegisterRequest
): Promise<RegisterResponse> => {
  const {
    confirmPassword: _confirmPassword,
    termsAccepted: _termsAccepted,
    ...payload
  } = data;
  return (await httpClient.post("/auth/register", payload)).data;
};
