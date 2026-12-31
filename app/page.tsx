import type { Metadata } from "next";
import { LoginFeature } from "@features/auth/login-feature";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to glasskit-ui to access the live dashboard and component showcase.",
};

export default function HomePage() {
  return <LoginFeature />;
}
