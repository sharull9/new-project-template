import { authMutationKeys } from "@/modules/auth/api/keys";
import { registerSendOtpFunction } from "@/modules/auth/api/register-send-otp/function";
import { mutationOptions } from "@tanstack/react-query";

export const registerSendOtpMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.registerSendOtp(),
		mutationFn: registerSendOtpFunction,
	});
