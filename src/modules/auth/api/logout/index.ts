import { getQueryClient } from "@/lib/query";
import { authMutationKeys } from "@/modules/auth/api/keys";
import { logoutFunction } from "@/modules/auth/api/logout/function";
import { mutationOptions } from "@tanstack/react-query";

export const logoutMutationOptions = () =>
	mutationOptions({
		mutationKey: authMutationKeys.logout(),
		mutationFn: logoutFunction,
		onSettled: () => {
			const queryClient = getQueryClient();
			queryClient.clear();
		},
	});
