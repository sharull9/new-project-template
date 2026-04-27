import { authMutationKeys } from "@/modules/auth/api/keys";
import { registerVerifyOtpFunction } from "@/modules/auth/api/register-verify-otp/function";
import { mutationOptions } from "@tanstack/react-query";

export const registerVerifyOtpMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.registerVerifyOtp(),
		mutationFn: registerVerifyOtpFunction,
	});
