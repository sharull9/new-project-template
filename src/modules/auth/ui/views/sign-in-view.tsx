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
import { Spinner } from "@/components/ui/spinner";
import { COOKIE_NAME } from "@/constants";
import { api } from "@/lib/api";
import { handleError } from "@/lib/api/utils";
import { cn } from "@/lib/utils";
import type { SignInResponse } from "@/modules/auth/api/sign-in/type";
import { loginSchema } from "@/modules/auth/schema/login-schema";
import { tenant } from "@/tenant";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import type { Route } from "next";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function getAccessToken(response: SignInResponse) {
  return (
    response.accessToken ??
    response.token ??
    response.data?.accessToken ??
    response.data?.token
  );
}

export function SignInView({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const signInFn = useMutation(api.auth.signIn());
  const t = useTranslations("Auth");
  const [authError, setAuthError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      identifier: "",
      password: "",
    },
    validators: {
      onSubmit: loginSchema,
      onBlur: loginSchema,
    },
    onSubmit: ({ value }) => {
      setAuthError(null);
      signInFn.mutate(value, {
        onSuccess: (response) => {
          const token = getAccessToken(response);
          if (token) {
            localStorage.setItem(COOKIE_NAME, token);
          }

          router.push((searchParams.get("next") ?? "/dashboard") as Route);
        },
        onError: (error) => {
          const tt = handleError("Invalid Credential", error);
          setAuthError(tt.description);
          return tt;
        },
      });
    },
  });

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            className="p-6 md:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">{t("signIn")}</h1>
                <p className="text-muted-foreground text-balance">
                  {t("signInSubtitle", { tenantName: tenant.shortName })}
                </p>
              </div>
              <form.Field name="identifier">
                {(field) => (
                  <Field data-invalid={field.state.meta.errors.length > 0}>
                    <FieldLabel htmlFor={field.name}>
                      {t("emailPhoneUsername")}
                    </FieldLabel>
                    <Input
                      id={field.name}
                      placeholder={t("emailPhoneUsernamePlaceholder")}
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
                    <div className="flex items-center">
                      <FieldLabel htmlFor={field.name}>
                        {t("password")}
                      </FieldLabel>
                      <Link
                        href="/forgot-password"
                        className="ml-auto text-sm underline-offset-2 hover:underline"
                      >
                        {t("forgotPassword")}
                      </Link>
                    </div>
                    <PasswordInput
                      id={field.name}
                      type="password"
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
              {authError && (
                <Alert variant="destructive">
                  <AlertDescription>{authError}</AlertDescription>
                </Alert>
              )}
              <Field>
                <Button type="submit" disabled={signInFn.isPending}>
                  {signInFn.isPending && <Spinner data-icon="inline-start" />}
                  {t("loginButton")}
                </Button>
              </Field>
              <FieldDescription className="text-center">
                {t("noAccount")}{" "}
                <Link
                  href="/sign-up"
                  className="hover:text-primary underline underline-offset-4"
                >
                  {t("signUpLink")}
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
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

      <FieldDescription className="px-6 text-center">
        {t("byClickingContinue")} <a href="#">{t("termsOfService")}</a> &{" "}
        <a href="#">{t("privacyPolicy")}</a>.
      </FieldDescription>
    </div>
  );
}
