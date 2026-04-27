import { z } from "zod";

export const registerSchema = z
	.object({
		fullName: z.string().min(2, "Full name must be at least 2 characters"),
		email: z.email("Enter a valid email address"),
		phone: z.string().min(7, "Enter a valid phone number").max(20, "Phone number is too long"),
		password: z
			.string()
			.min(8, "Password must be at least 8 characters")
			.max(100, "Password must be less than 100 characters")
			.regex(/[A-Z]/, "Password must include an uppercase letter")
			.regex(/[a-z]/, "Password must include a lowercase letter")
			.regex(/[0-9]/, "Password must include a number"),
		confirmPassword: z.string(),
		termsAccepted: z.boolean().refine((value) => value, "You must accept the terms to continue"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});
