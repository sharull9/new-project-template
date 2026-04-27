import { authMutationKeys } from "@/modules/auth/api/keys";
import { registerResendOtpFunction } from "@/modules/auth/api/register-resend-otp/function";
import { mutationOptions } from "@tanstack/react-query";

export const registerResendOtpMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.registerResendOtp(),
		mutationFn: registerResendOtpFunction,
	});
