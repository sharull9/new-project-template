import type { otpSchema } from "@/modules/auth/schema/forgot-password-schema";
import type { z } from "zod";

export type ForgotPasswordVerifyOtpRequest = z.infer<typeof otpSchema>;

export type ForgotPasswordVerifyOtpResponse = {
	success?: boolean;
	message?: string;
	data?: {
		resetToken?: string;
	};
	resetToken?: string;
};
