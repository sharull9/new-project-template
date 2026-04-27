import { getQueryClient } from "@/lib/query";
import { authMutationKeys } from "@/modules/auth/api/keys";
import { meQueryOptions } from "@/modules/auth/api/me";
import { signInFunction } from "@/modules/auth/api/sign-in/function";
import { mutationOptions } from "@tanstack/react-query";

export const signInMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.signIn(),
		mutationFn: signInFunction,
		onSettled: () => {
			const queryClient = getQueryClient();
			return queryClient.invalidateQueries({ queryKey: meQueryOptions().queryKey });
		},
	});
