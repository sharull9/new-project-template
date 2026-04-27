import type { NormalResponse } from "@/lib/api/types";

export type RegisterSendOtpRequest = {
  identifier: string;
};

export type RegisterSendOtpResponse = NormalResponse;
