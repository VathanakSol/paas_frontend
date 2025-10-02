"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/hooks/useAuth";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import OTPVerification from "./OTPVerification";
import EmailVerification from "./EmailVerification";

type AuthStep = "login" | "register" | "verify-email" | "verify-registration";

interface AuthFlowProps {
  initialStep?: AuthStep;
  onSuccess?: () => void;
}

export default function AuthFlow({ 
  initialStep = "login", 
  onSuccess 
}: AuthFlowProps) {
  const [currentStep, setCurrentStep] = useState<AuthStep>(initialStep);
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [registrationEmail, setRegistrationEmail] = useState<string>("");
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && user) {
      if (!user.is_email_verified) {
        setShowEmailVerification(true);
      } else {
        onSuccess?.();
        router.push("/dashboard");
      }
    }
  }, [isAuthenticated, user, onSuccess, router]);

  const handleLoginSuccess = () => {
    // The useEffect above will handle the redirect based on email verification status
  };

  const handleRegisterSuccess = (email: string) => {
    setRegistrationEmail(email);
    setCurrentStep("verify-registration");
  };

  const handleEmailVerificationSuccess = () => {
    setShowEmailVerification(false);
    onSuccess?.();
    router.push("/dashboard");
  };

  const handleRegistrationVerificationSuccess = () => {
    setCurrentStep("login");
    setRegistrationEmail("");
  };

  // If user is authenticated but email not verified, show verification
  if (isAuthenticated && showEmailVerification) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Verify Your Email
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Please verify your email address to continue
            </p>
          </div>
          <OTPVerification 
            onVerificationSuccess={handleEmailVerificationSuccess}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {currentStep === "login" && (
          <>
            <LoginForm onSuccess={handleLoginSuccess} />
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <button
                  onClick={() => setCurrentStep("register")}
                  className="text-blue-600 hover:text-blue-500 font-medium"
                >
                  Register here
                </button>
              </p>
            </div>
          </>
        )}

        {currentStep === "register" && (
          <>
            <RegisterForm onSuccess={handleRegisterSuccess} />
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <button
                  onClick={() => setCurrentStep("login")}
                  className="text-blue-600 hover:text-blue-500 font-medium"
                >
                  Login here
                </button>
              </p>
            </div>
          </>
        )}

        {currentStep === "verify-registration" && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Registration Successful!
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Please verify your email address to complete registration
              </p>
            </div>
            <EmailVerification 
              email={registrationEmail}
              onVerificationSuccess={handleRegistrationVerificationSuccess}
              onBackToLogin={() => setCurrentStep("login")}
            />
          </>
        )}
      </div>
    </div>
  );
}