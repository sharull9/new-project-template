import type { MeResponse } from "@/modules/auth/api/me/type";
import { useAuthStore } from "@/modules/auth/store/use-auth-store";

export const meFunction = async (): Promise<MeResponse> => {
	// Backend placeholder:
	// return (await httpClient.get("/auth/me")).data;
	// Mock mode reads the current persisted auth user.
	const user = useAuthStore.getState().hydrateFromToken();

	return {
		success: !!user,
		message: user ? "Mock user loaded." : "No mock session.",
		user,
		data: user,
	};
};
