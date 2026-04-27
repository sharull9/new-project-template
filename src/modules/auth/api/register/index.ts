import { authMutationKeys } from "@/modules/auth/api/keys";
import { registerFunction } from "@/modules/auth/api/register/function";
import { mutationOptions } from "@tanstack/react-query";

export const registerMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.register(),
		mutationFn: registerFunction,
	});
