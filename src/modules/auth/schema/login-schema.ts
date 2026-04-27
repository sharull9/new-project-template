import { z } from "zod";

export const loginSchema = z.object({
	identifier: z.string().min(1, "Enter your email, phone, or username"),
	password: z
		.string("Enter a password")
		.min(8, "Password must be at least 8 characters")
		.max(20, "Password must be less than 20 characters"),
});
