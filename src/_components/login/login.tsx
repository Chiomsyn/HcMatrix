"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import ContentOverlay from "./content-overlay";
import { useAuth } from "@/contexts/auth-context";
import { LoginRequest } from "@/lib/api/auth-service";
import { Button } from "../ui/button";
import FormInput from "../ui/form-input";
import Image from "next/image";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  // .min(8, "Password must be at least 8 characters")
  // .regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
  //   "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  // ),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { login, isLoading, error, clearError } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const toggleVisibility = () => setIsVisible(!isVisible);

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    setFormError(null);

    const credentials: LoginRequest = {
      email: data.email,
      password: data.password,
    };

    try {
      await login(credentials);
    } catch (err: any) {
      console.log(err);
      setFormError(err.message || "Login failed. Please try again.");
      reset({ password: "" });
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-red-50">
      <div className="flex min-h-screen">
        {/* Left Column - Login Form */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-8 lg:p-12">
          <div className="w-full max-w-md lg:max-w-lg  ">
            <div className="mb-8 w-full flex flex-col">
              <Image
                src={"/images/logo.png"}
                height={5000}
                width={5000}
                alt="logo"
                className="w-40.5 h-8 object-contain self-center"
              />
              <span className="text-lg  text-gray-600 text-center mt-2 block">
                Sign in to manage your organization
              </span>
            </div>

            {/* Login Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 px-8 pt-8"
            >
              {/* Email Field */}
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <FormInput
                    label="Email Address"
                    type="email"
                    placeholder="you@company.com"
                    icon={Mail}
                    error={errors.email?.message}
                    disabled={isLoading}
                    field={field}
                  />
                )}
              />

              {/* Password Field */}
              <div className="space-y-2 relative">
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <FormInput
                      label="Password"
                      type={isVisible ? "text" : "password"}
                      placeholder="......"
                      icon={Lock}
                      error={errors.password?.message}
                      disabled={isLoading}
                      endContent={
                        <button
                          type="button"
                          onClick={toggleVisibility}
                          className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                          disabled={isLoading}
                          aria-label={
                            isVisible ? "Hide password" : "Show password"
                          }
                        >
                          {isVisible ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      }
                      field={field}
                    />
                  )}
                />
                <Link
                  href="/forgot-password"
                  className="text-sm absolute right-0 top-0 text-pri-main hover:text-blue-800 transition-colors duration-200 flex items-center gap-1 group"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button className="w-full" disabled={isLoading}>
                Sign In
              </Button>

              <div className="flex items-center gap-2 w-full">
                <div className="h-px bg-gray-200 w-full"></div>
                <p className="text-nowrap text-gray-600 text-sm">
                  Or continue with
                </p>
                <div className="h-px bg-gray-200 w-full"></div>
              </div>

              {/* Google Button */}
              <Button
                variant={"outline"}
                className="w-full"
                disabled={isLoading}
              >
                <Image
                  src={"/images/google-logo.svg"}
                  height={5000}
                  width={5000}
                  alt="google-logo"
                  className="h-4 w-4 object-contain"
                />
                Login with Google
              </Button>

              <p className="text-sm text-gray-600 w-full text-center">
                Don't have an account?{" "}
                <Link
                  href="https://chiomsyndev.vercel.app/"
                  className="text-pri-main hover:text-blue-800  transition-colors duration-200"
                >
                  Contact your administrator
                </Link>
              </p>
            </form>

            <p> Email: hcmut@capital.com</p>
            <span>Password: password</span>
          </div>
        </div>

        {/* Right Column  */}
        <div className="hidden lg:flex flex-1 bg-linear-to-br from-blue-900 via-blue-800 to-purple-900  relative overflow-hidden">
          <Image
            src={"/images/login-image.png"}
            alt="Login Background"
            fill
            className="object-cover object-center"
          />
          <ContentOverlay />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
