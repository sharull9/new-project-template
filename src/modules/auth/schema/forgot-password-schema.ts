import { z } from "zod";

export const authIdentifierSchema = z.object({
	identifier: z.string().min(1, "Enter your registered email or phone"),
});

export const otpSchema = z.object({
	identifier: z.string().min(1, "Enter your registered email or phone"),
	otp: z.string().length(6, "Enter the 6-digit OTP"),
});

export const resetPasswordBaseSchema = z.object({
	identifier: z.string().min(1, "Enter your registered email or phone"),
	otp: z.string().length(6, "Enter the 6-digit OTP"),
	resetToken: z.string().optional(),
	password: z
		.string()
		.min(8, "Password must be at least 8 characters")
		.max(100, "Password must be less than 100 characters")
		.regex(/[A-Z]/, "Password must include an uppercase letter")
		.regex(/[a-z]/, "Password must include a lowercase letter")
		.regex(/[0-9]/, "Password must include a number"),
	confirmPassword: z.string(),
});

export const resetPasswordSchema = resetPasswordBaseSchema.refine((data) => data.password === data.confirmPassword, {
	message: "Passwords do not match",
	path: ["confirmPassword"],
});
