import type { AuthTokenPayload } from "@/modules/auth/api/sign-in/type";

export type RefreshRequest = {
	refreshToken: string;
};

export type RefreshResponse = AuthTokenPayload & {
	success?: boolean;
	message?: string;
	data?: AuthTokenPayload;
};
