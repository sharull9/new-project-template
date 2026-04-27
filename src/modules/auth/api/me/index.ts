import { authKeys } from "@/modules/auth/api/keys";
import { meFunction } from "@/modules/auth/api/me/function";
import { queryOptions } from "@tanstack/react-query";

export const meQueryOptions = () =>
	queryOptions({
		queryKey: authKeys.me(),
		queryFn: meFunction,
	});
