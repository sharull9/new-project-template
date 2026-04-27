"use client";

import { PasswordInput } from "@/components/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { registerSchema } from "@/modules/auth/schema/register-schema";
import { tenant } from "@/tenant";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import type { Route } from "next";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";

const registerOtpSchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit OTP"),
});

export function SignUpView({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const registerFn = useMutation(api.auth.register());
  const verifyOtpFn = useMutation(api.auth.registerVerifyOtp());
  const resendOtpFn = useMutation(api.auth.registerResendOtp());
  const [authError, setAuthError] = useState<string | null>(null);
  const [pendingIdentifier, setPendingIdentifier] = useState<string | null>(
    null
  );

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
    validators: {
      onSubmit: registerSchema,
      onBlur: registerSchema,
    },
    onSubmit: ({ value }) => {
      setAuthError(null);
      registerFn.mutate(value, {
        onSuccess: (response) => {
          setPendingIdentifier(response.data?.identifier ?? value.email);
        },
        onError: (error) => {
          const tt = handleError(t("registerFailed"), error);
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
      onSubmit: registerOtpSchema,
      onBlur: registerOtpSchema,
    },
    onSubmit: ({ value }) => {
      if (!pendingIdentifier) return;
      setAuthError(null);
      verifyOtpFn.mutate(
        { identifier: pendingIdentifier, otp: value.otp },
        {
          onSuccess: () => router.push("/sign-in" as Route),
          onError: (error) => {
            const tt = handleError(t("otpVerifyFailed"), error);
            setAuthError(tt.description);
          },
        }
      );
    },
  });

  const isOtpStep = Boolean(pendingIdentifier);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            className="p-6 md:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              if (isOtpStep) {
                otpForm.handleSubmit();
                return;
              }
              form.handleSubmit();
            }}
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">
                  {isOtpStep ? t("verifyAccount") : t("signUp")}
                </h1>
                <p className="text-muted-foreground text-balance">
                  {isOtpStep
                    ? t("verifyAccountSubtitle", {
                        identifier: pendingIdentifier ?? "",
                      })
                    : t("signUpSubtitle", { tenantName: tenant.shortName })}
                </p>
              </div>

              {authError && (
                <Alert variant="destructive">
                  <AlertDescription>{authError}</AlertDescription>
                </Alert>
              )}

              {isOtpStep ? (
                <>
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
                      disabled={resendOtpFn.isPending}
                      onClick={() => {
                        if (!pendingIdentifier) return;
                        setAuthError(null);
                        resendOtpFn.mutate(
                          { identifier: pendingIdentifier },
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
                </>
              ) : (
                <>
                  <form.Field name="fullName">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("fullName")}
                        </FieldLabel>
                        <Input
                          id={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder={t("fullNamePlaceholder")}
                          aria-invalid={field.state.meta.errors.length > 0}
                        />
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="email">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("email")}
                        </FieldLabel>
                        <Input
                          id={field.name}
                          type="email"
                          placeholder={t("emailPlaceholder")}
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
                  </form.Field>

                  <form.Field name="phone">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("phone")}
                        </FieldLabel>
                        <Input
                          id={field.name}
                          type="tel"
                          placeholder={t("phonePlaceholder")}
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
                  </form.Field>

                  <form.Field name="password">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <FieldLabel htmlFor={field.name}>
                          {t("password")}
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
                  </form.Field>

                  <form.Field name="confirmPassword">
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
                  </form.Field>

                  <form.Field name="termsAccepted">
                    {(field) => (
                      <Field data-invalid={field.state.meta.errors.length > 0}>
                        <div className="flex items-start gap-2">
                          <Checkbox
                            id={field.name}
                            checked={field.state.value}
                            onCheckedChange={(checked) =>
                              field.handleChange(checked === true)
                            }
                            className="mt-0.5"
                            aria-invalid={field.state.meta.errors.length > 0}
                          />
                          <FieldLabel
                            htmlFor={field.name}
                            className="cursor-pointer leading-snug font-normal"
                          >
                            {t("termsConsent")}
                          </FieldLabel>
                        </div>
                        {field.state.meta.errors.length > 0 && (
                          <FieldError>
                            {field.state.meta.errors[0]?.message}
                          </FieldError>
                        )}
                      </Field>
                    )}
                  </form.Field>

                  <Field>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={registerFn.isPending}
                    >
                      {registerFn.isPending && (
                        <Spinner data-icon="inline-start" />
                      )}
                      {t("registerButton")}
                    </Button>
                  </Field>

                  <FieldDescription className="text-center">
                    {t("hasAccount")}{" "}
                    <Link
                      href="/sign-in"
                      className="hover:text-primary underline underline-offset-4"
                    >
                      {t("signInLink")}
                    </Link>
                  </FieldDescription>
                </>
              )}
            </FieldGroup>
          </form>

          <div className="bg-muted relative hidden flex-col items-center justify-center gap-4 p-8 text-center md:flex">
            <div className="bg-primary/10 flex items-center justify-center rounded-lg">
              <Image
                src={tenant.assets.logoLight ?? "/placeholder.svg"}
                alt={tenant.name}
                width={300}
                height={60}
              />
            </div>
            <div>
              <h2 className="text-lg font-semibold">{tenant.name}</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("signUpSubtitle", { tenantName: tenant.shortName })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
