import { authMutationKeys } from "@/modules/auth/api/keys";
import { forgotPasswordResetFunction } from "@/modules/auth/api/forgot-password-reset/function";
import { mutationOptions } from "@tanstack/react-query";

export const forgotPasswordResetMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.forgotPasswordReset(),
		mutationFn: forgotPasswordResetFunction,
	});
