"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { m } from "motion/react";
import { EyeIcon, EyeOffIcon, LayersIcon, Loader2Icon, LogInIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/card";
import { Input } from "@ui/input";
import { Label } from "@ui/label";
import { useAuth } from "@providers/auth-provider";
import { isApiError } from "@api/http-client";
import { loginSchema, type LoginFormValues } from "@schemas/auth.schema";
import { EASE_GLASS } from "@animations/motion-presets";
import { SITE_CONFIG } from "@config/site";

const DEFAULT_DEMO_EMAIL = "danish@gmail.com";
const DEFAULT_DEMO_PASSWORD = "1234567890";

export function LoginFeature() {
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: DEFAULT_DEMO_EMAIL,
      password: DEFAULT_DEMO_PASSWORD,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const user = await login(values);
      toast.success(`Welcome back, ${user.name}!`);
      router.replace("/dashboard");
    } catch (error) {
      const message = isApiError(error) ? error.message : "Unable to sign in. Please try again.";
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
              Sign in to {SITE_CONFIG.name}
            </CardTitle>
            <CardDescription className="glass-gradient-flow bg-linear-to-r from-foreground/70 via-foreground to-foreground/70 bg-clip-text text-xs text-transparent">
              Demo credentials are prefilled for instant access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="danish@gmail.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter password"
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

              <Button type="submit" disabled={isSubmitting} className="mt-1 w-full">
                {isSubmitting ? (
                  <>
                    <Loader2Icon className="size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogInIcon className="size-4" />
                    Sign In
                  </>
                )}
              </Button>

              <p className="text-center text-xs opacity-75">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="font-medium underline underline-offset-4">
                  Create one
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </m.div>
    </div>
  );
}
