"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { m } from "motion/react";
import { EyeIcon, EyeOffIcon, LayersIcon, Loader2Icon, UserPlusIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/card";
import { Input } from "@ui/input";
import { Label } from "@ui/label";
import { useAuth } from "@providers/auth-provider";
import { isApiError } from "@api/http-client";
import { registerSchema, type RegisterFormValues } from "@schemas/auth.schema";
import { EASE_GLASS } from "@animations/motion-presets";
import { SITE_CONFIG } from "@config/site";

export function RegisterFeature() {
  const router = useRouter();
  const { register: registerAccount } = useAuth();
  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      const user = await registerAccount(values);
      toast.success(`Account created for ${user.name}!`);
      router.replace("/dashboard");
    } catch (error) {
      const message = isApiError(error)
        ? error.message
        : "Unable to create account. Please try again.";
      toast.error(message);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center px-4 py-10">
      <m.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: EASE_GLASS }}
        className="w-full max-w-md"
      >
        <Card className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="glass-gradient-flow absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-indigo-400 to-cyan-300"
          />
          <CardHeader className="items-center space-y-2 pb-4 text-center">
            <div className="flex size-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-sm">
              <LayersIcon className="size-5" />
            </div>
            <CardTitle className="text-xl font-semibold tracking-tight">
              Create your account
            </CardTitle>
            <CardDescription className="text-xs opacity-75">
              Start exploring {SITE_CONFIG.name} workspace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="register-name">Full Name</Label>
                <Input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-xs text-destructive">{errors.name.message}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="register-email">Email</Label>
                <Input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="register-password">Password</Label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    className="pr-10"
                    aria-invalid={Boolean(errors.password)}
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex w-9 items-center justify-center opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                </div>
                {errors.password ? (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="register-confirm-password">Confirm Password</Label>
                <Input
                  id="register-confirm-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword ? (
                  <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                ) : null}
              </div>

              <Button type="submit" disabled={isSubmitting} className="mt-1 w-full">
                {isSubmitting ? (
                  <>
                    <Loader2Icon className="size-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <UserPlusIcon className="size-4" />
                    Create Account
                  </>
                )}
              </Button>

              <p className="text-center text-xs opacity-75">
                Already have an account?{" "}
                <Link href="/" className="font-medium underline underline-offset-4">
                  Sign in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </m.div>
    </div>
  );
}
