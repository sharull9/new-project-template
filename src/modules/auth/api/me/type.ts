import type { AuthUser } from "@/modules/auth/api/sign-in/type";

export type MeResponse = {
	success?: boolean;
	message?: string;
	data?: AuthUser;
	user?: AuthUser;
};
