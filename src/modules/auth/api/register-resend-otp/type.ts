import type { NormalResponse } from "@/lib/api/types";

export type RegisterResendOtpRequest = {
  identifier: string;
};

export type RegisterResendOtpResponse = NormalResponse;
