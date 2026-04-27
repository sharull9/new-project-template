import { authMutationKeys } from "@/modules/auth/api/keys";
import { forgotPasswordSendOtpFunction } from "@/modules/auth/api/forgot-password-send-otp/function";
import { mutationOptions } from "@tanstack/react-query";

export const forgotPasswordSendOtpMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.forgotPasswordSendOtp(),
		mutationFn: forgotPasswordSendOtpFunction,
	});
