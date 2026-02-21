"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast: "bg-white text-gray-950 border shadow-lg",
          description: "text-gray-600",
        },
      }}
    />
  );
}
