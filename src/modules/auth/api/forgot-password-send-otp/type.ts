import type { NormalResponse } from "@/lib/api/types";
import type { authIdentifierSchema } from "@/modules/auth/schema/forgot-password-schema";
import type { z } from "zod";

export type ForgotPasswordSendOtpRequest = z.infer<typeof authIdentifierSchema>;

export type ForgotPasswordSendOtpResponse = NormalResponse;
