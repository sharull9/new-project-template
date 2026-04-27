export const authKeys = {
	all: ["auth"] as const,
	me: () => [...authKeys.all, "me"] as const,
} as const;

export const authMutationKeys = {
	all: ["auth"] as const,
	signIn: () => [...authMutationKeys.all, "sign-in"] as const,
	logout: () => [...authMutationKeys.all, "logout"] as const,
	refresh: () => [...authMutationKeys.all, "refresh"] as const,
	register: () => [...authMutationKeys.all, "register"] as const,
	registerSendOtp: () => [...authMutationKeys.all, "register-send-otp"] as const,
	registerVerifyOtp: () => [...authMutationKeys.all, "register-verify-otp"] as const,
	registerResendOtp: () => [...authMutationKeys.all, "register-resend-otp"] as const,
	forgotPasswordSendOtp: () => [...authMutationKeys.all, "forgot-password-send-otp"] as const,
	forgotPasswordVerifyOtp: () => [...authMutationKeys.all, "forgot-password-verify-otp"] as const,
	forgotPasswordReset: () => [...authMutationKeys.all, "forgot-password-reset"] as const,
} as const;
