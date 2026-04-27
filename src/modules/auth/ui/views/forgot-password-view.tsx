"use client";

import { PasswordInput } from "@/components/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { api } from "@/lib/api";
import { handleError } from "@/lib/api/utils";
import { cn } from "@/lib/utils";
import {
  authIdentifierSchema,
  resetPasswordBaseSchema,
} from "@/modules/auth/schema/forgot-password-schema";
import { tenant } from "@/tenant";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { z } from "zod";

type ForgotPasswordStep = "identifier" | "otp" | "reset" | "success";

const otpOnlySchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit OTP"),
});

const resetPasswordFormSchema = resetPasswordBaseSchema.pick({
  password: true,
  confirmPassword: true,
});

export function ForgotPasswordView({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const t = useTranslations("Auth");
  const sendOtpFn = useMutation(api.auth.forgotPasswordSendOtp());
  const verifyOtpFn = useMutation(api.auth.forgotPasswordVerifyOtp());
  const resetFn = useMutation(api.auth.forgotPasswordReset());
  const [step, setStep] = useState<ForgotPasswordStep>("identifier");
  const [authError, setAuthError] = useState<string | null>(null);
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState<string | undefined>();

  const identifierForm = useForm({
    defaultValues: {
      identifier: "",
    },
    validators: {
      onSubmit: authIdentifierSchema,
      onBlur: authIdentifierSchema,
    },
    onSubmit: ({ value }) => {
      setAuthError(null);
      sendOtpFn.mutate(value, {
        onSuccess: () => {
          setIdentifier(value.identifier);
          setStep("otp");
        },
        onError: (error) => {
          const tt = handleError(t("otpSendFailed"), error);
          setAuthError(tt.description);
        },
      });
    },
  });

  const otpForm = useForm({
    defaultValues: {
      otp: "",
    },
    validators: {
      onSubmit: otpOnlySchema,
      onBlur: otpOnlySchema,
    },
    onSubmit: ({ value }) => {
      setAuthError(null);
      verifyOtpFn.mutate(
        { ...value, identifier },
        {
          onSuccess: (response) => {
            setOtp(value.otp);
            setResetToken(response.resetToken ?? response.data?.resetToken);
            setStep("reset");
          },
          onError: (error) => {
            const tt = handleError(t("otpVerifyFailed"), error);
            setAuthError(tt.description);
          },
        }
      );
    },
  });

  const resetForm = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: resetPasswordFormSchema,
      onBlur: resetPasswordFormSchema,
    },
    onSubmit: ({ value }) => {
      setAuthError(null);
      resetFn.mutate(
        { ...value, identifier, otp, resetToken },
        {
          onSuccess: () => setStep("success"),
          onError: (error) => {
            const tt = handleError(t("resetPasswordFailed"), error);
            setAuthError(tt.description);
          },
        }
      );
    },
  });

  const stepTitle = {
    identifier: t("forgotPasswordSteps.identifier.title"),
    otp: t("forgotPasswordSteps.otp.title"),
    reset: t("forgotPasswordSteps.reset.title"),
    success: t("forgotPasswordSteps.success.title"),
  }[step];

  const stepSubtitle = {
    identifier: t("forgotPasswordSteps.identifier.subtitle", {
      tenantName: tenant.shortName,
    }),
    otp: t("forgotPasswordSteps.otp.subtitle", { identifier }),
    reset: t("forgotPasswordSteps.reset.subtitle", { identifier }),
    success: t("forgotPasswordSteps.success.subtitle"),
  }[step];

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <FieldGroup className="p-6 md:p-8">
            <div className="flex flex-col items-center gap-2 text-center">
              <h1 className="text-2xl font-bold">{stepTitle}</h1>
              <p className="text-muted-foreground text-balance">
                {stepSubtitle}
              </p>
            </div>

            {authError && (
              <Alert variant="destructive">
                <AlertDescription>{authError}</AlertDescription>
              </Alert>
            )}

            {step === "identifier" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  identifierForm.handleSubmit();
                }}
              >
                <FieldGroup>
                  <identifierForm.Field name="identifier">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("emailOrPhone")}
                        </FieldLabel>
                        <Input
                          id={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder={t("emailOrPhonePlaceholder")}
                          aria-invalid={field.state.meta.errors.length > 0}
                        />
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </identifierForm.Field>
                  <Field>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={sendOtpFn.isPending}
                    >
                      {sendOtpFn.isPending && (
                        <Spinner data-icon="inline-start" />
                      )}
                      {t("sendOtpButton")}
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            )}

            {step === "otp" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  otpForm.handleSubmit();
                }}
              >
                <FieldGroup>
                  <otpForm.Field name="otp">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("otpCode")}
                        </FieldLabel>
                        <InputOTP
                          id={field.name}
                          maxLength={6}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(value) => field.handleChange(value)}
                          aria-invalid={field.state.meta.errors.length > 0}
                        >
                          <InputOTPGroup>
                            {Array.from({ length: 6 }).map((_, index) => (
                              <InputOTPSlot key={index} index={index} />
                            ))}
                          </InputOTPGroup>
                        </InputOTP>
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </otpForm.Field>
                  <Field>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={verifyOtpFn.isPending}
                    >
                      {verifyOtpFn.isPending && (
                        <Spinner data-icon="inline-start" />
                      )}
                      {t("verifyOtpButton")}
                    </Button>
                  </Field>
                  <FieldDescription className="text-center">
                    <Button
                      type="button"
                      variant="link"
                      className="h-auto p-0"
                      disabled={sendOtpFn.isPending}
                      onClick={() => {
                        setAuthError(null);
                        sendOtpFn.mutate(
                          { identifier },
                          {
                            onError: (error) => {
                              const tt = handleError(
                                t("otpResendFailed"),
                                error
                              );
                              setAuthError(tt.description);
                            },
                          }
                        );
                      }}
                    >
                      {t("resendOtp")}
                    </Button>
                  </FieldDescription>
                </FieldGroup>
              </form>
            )}

            {step === "reset" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resetForm.handleSubmit();
                }}
              >
                <FieldGroup>
                  <resetForm.Field name="password">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("newPassword")}
                        </FieldLabel>
                        <PasswordInput
                          id={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={field.state.meta.errors.length > 0}
                        />
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </resetForm.Field>

                  <resetForm.Field name="confirmPassword">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("confirmPassword")}
                        </FieldLabel>
                        <PasswordInput
                          id={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={field.state.meta.errors.length > 0}
                        />
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </resetForm.Field>

                  <Field>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={resetFn.isPending}
                    >
                      {resetFn.isPending && (
                        <Spinner data-icon="inline-start" />
                      )}
                      {t("resetPasswordButton")}
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            )}

            {step === "success" && (
              <Field>
                <Button asChild className="w-full">
                  <Link href="/sign-in">{t("backToLogin")}</Link>
                </Button>
              </Field>
            )}

            {step !== "success" && (
              <FieldDescription className="text-center">
                <Link
                  href="/sign-in"
                  className="hover:text-primary underline underline-offset-4"
                >
                  {t("backToLogin")}
                </Link>
              </FieldDescription>
            )}
          </FieldGroup>
          <div className="bg-muted relative hidden md:block">
            <Image
              src="/placeholder.svg"
              alt="Image"
              fill
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
