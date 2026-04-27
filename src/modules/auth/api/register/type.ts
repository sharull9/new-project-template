import type { NormalResponse } from "@/lib/api/types";
import type { registerSchema } from "@/modules/auth/schema/register-schema";
import type { z } from "zod";

export type RegisterRequest = z.infer<typeof registerSchema>;

export type RegisterResponse = NormalResponse & {
  data?: {
    identifier?: string;
    verificationRequired?: boolean;
  };
};
