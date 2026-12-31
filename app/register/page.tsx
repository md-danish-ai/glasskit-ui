import type { Metadata } from "next";
import { RegisterFeature } from "@features/auth/register-feature";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a workspace account for glasskit-ui.",
};

export default function RegisterPage() {
  return <RegisterFeature />;
}
