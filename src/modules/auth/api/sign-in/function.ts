import type { SignInResponse } from "@/modules/auth/api/sign-in/type";
import { loginSchema } from "@/modules/auth/schema/login-schema";
import { useAuthStore } from "@/modules/auth/store/use-auth-store";
import z from "zod";

export const signInFunction = async (
  data: z.infer<typeof loginSchema>
): Promise<SignInResponse> => {
  // Backend placeholder:
  // return (await httpClient.post("/auth/login", data)).data;
  // Mock mode returns the authenticated user from the local Zustand-backed auth service.
  const user = useAuthStore.getState().signIn(data.identifier, data.password);
  const token = useAuthStore.getState().token;

  return {
    success: true,
    message: "Signed in with mock credentials.",
    accessToken: token || "",
    refreshToken: token ? `${token}-refresh` : undefined,
    user,
    data: {
      accessToken: token || "",
      refreshToken: token ? `${token}-refresh` : undefined,
      user,
    },
  };
};
