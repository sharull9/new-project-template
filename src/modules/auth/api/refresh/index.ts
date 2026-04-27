import { authMutationKeys } from "@/modules/auth/api/keys";
import { refreshFunction } from "@/modules/auth/api/refresh/function";
import { mutationOptions } from "@tanstack/react-query";

export const refreshMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.refresh(),
		mutationFn: refreshFunction,
	});
