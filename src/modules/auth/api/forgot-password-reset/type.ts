import type { NormalResponse } from "@/lib/api/types";
import type { resetPasswordSchema } from "@/modules/auth/schema/forgot-password-schema";
import type { z } from "zod";

export type ForgotPasswordResetRequest = z.infer<typeof resetPasswordSchema>;

export type ForgotPasswordResetResponse = NormalResponse;
