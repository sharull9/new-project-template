"use client";

import { AuthLayout } from "@/modules/auth/ui/layouts/auth-layout";
import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { useAuthStore } from "@/modules/auth/store/use-auth-store";

export function AuthGuard({ children }: React.PropsWithChildren) {
	const status = useAuthStore((state) => state.status);

	if (status !== "authenticated") {
		return (
			<AuthLayout>
				<SignInView />
			</AuthLayout>
		);
	}

	return <>{children}</>;
}
