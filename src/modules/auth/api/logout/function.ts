import type { LogoutResponse } from "@/modules/auth/api/logout/type";
import { useAuthStore } from "@/modules/auth/store/use-auth-store";

export const logoutFunction = async (): Promise<LogoutResponse> => {
	// Backend placeholder:
	// return (await httpClient.post("/auth/logout")).data;
	// Mock mode clears the local persisted auth state.
	useAuthStore.getState().signOut();

	return {
		success: true,
		message: "Signed out.",
	};
};
