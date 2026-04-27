import { authMutationKeys } from "@/modules/auth/api/keys";
import { forgotPasswordVerifyOtpFunction } from "@/modules/auth/api/forgot-password-verify-otp/function";
import { mutationOptions } from "@tanstack/react-query";

export const forgotPasswordVerifyOtpMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.forgotPasswordVerifyOtp(),
		mutationFn: forgotPasswordVerifyOtpFunction,
	});
