import { forgotPasswordResetMutationOptions } from "@/modules/auth/api/forgot-password-reset";
import { forgotPasswordSendOtpMutationOptions } from "@/modules/auth/api/forgot-password-send-otp";
import { forgotPasswordVerifyOtpMutationOptions } from "@/modules/auth/api/forgot-password-verify-otp";
import { logoutMutationOptions } from "@/modules/auth/api/logout";
import { meQueryOptions } from "@/modules/auth/api/me";
import { refreshMutationOptions } from "@/modules/auth/api/refresh";
import { registerMutationOptions } from "@/modules/auth/api/register";
import { registerResendOtpMutationOptions } from "@/modules/auth/api/register-resend-otp";
import { registerSendOtpMutationOptions } from "@/modules/auth/api/register-send-otp";
import { registerVerifyOtpMutationOptions } from "@/modules/auth/api/register-verify-otp";
import { signInMutationOptions } from "@/modules/auth/api/sign-in";

export const authApi = {
	forgotPasswordReset: forgotPasswordResetMutationOptions,
	forgotPasswordSendOtp: forgotPasswordSendOtpMutationOptions,
	forgotPasswordVerifyOtp: forgotPasswordVerifyOtpMutationOptions,
	logout: logoutMutationOptions,
	me: meQueryOptions,
	refresh: refreshMutationOptions,
	register: registerMutationOptions,
	registerResendOtp: registerResendOtpMutationOptions,
	registerSendOtp: registerSendOtpMutationOptions,
	registerVerifyOtp: registerVerifyOtpMutationOptions,
	signIn: signInMutationOptions,
} as const;
