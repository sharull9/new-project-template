import type {
  RefreshRequest,
  RefreshResponse,
} from "@/modules/auth/api/refresh/type";
import { useAuthStore } from "@/modules/auth/store/use-auth-store";

export const refreshFunction = async (
  _data: RefreshRequest
): Promise<RefreshResponse> => {
  // Backend placeholder:
  // return (await httpClient.post("/auth/refresh", data)).data;
  // Mock mode returns the current local token when a session exists.
  const { token } = useAuthStore.getState();
  const user = useAuthStore.getState().hydrateFromToken();

  return {
    success: !!token,
    message: token ? "Mock token refreshed." : "No mock session.",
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
