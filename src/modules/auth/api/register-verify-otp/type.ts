import type { NormalResponse } from "@/lib/api/types";

export type RegisterVerifyOtpRequest = {
  identifier: string;
  otp: string;
};

export type RegisterVerifyOtpResponse = NormalResponse;
