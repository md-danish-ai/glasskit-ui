"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        style: {
          background: "var(--glass-bg-strong, rgba(255,255,255,0.22))",
          backdropFilter: "blur(var(--glass-blur, 14px))",
          WebkitBackdropFilter: "blur(var(--glass-blur, 14px))",
          border: "var(--glass-border, 1px solid rgba(255,255,255,0.3))",
          color: "var(--foreground)",
          borderRadius: "var(--glass-radius, 16px)",
          boxShadow: "var(--glass-shadow, 0 4px 30px rgba(0,0,0,0.12))",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
