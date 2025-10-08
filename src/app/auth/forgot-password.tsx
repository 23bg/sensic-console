import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import { forgotPassword, clearError, clearMessage } from "@/store/auth.store";
import ROUTES from "@/constant/route.constant";

const maskEmail = (email: string) => {
  const [name, domain] = email.split("@");
  if (!domain) return email;
  const maskedName = name.length > 2 
    ? name[0] + "*".repeat(name.length - 2) + name[name.length - 1]
    : name[0] + "*";
  return maskedName + "@" + domain;
};

const ForgotPasswordScreen: React.FC = () => {
  const [email, setEmail] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Read loading, error, and message from auth slice
  const { loading, error, message } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      navigate(ROUTES.HOME);
    }
  }, [navigate]);

  // Show error toast and clear error after display
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  // Show success message toast, set masked email alert, and clear message after display
  useEffect(() => {
    if (message) {
      toast.success(message);
      setMaskedEmail(maskEmail(email));
      dispatch(clearMessage());
      // You can still navigate or stay on the same page depending on UX
      // navigate(ROUTES.RESET_PASSWORD);
    }
  }, [message, dispatch, email]);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    dispatch(forgotPassword({ email }));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <form onSubmit={handleForgotPassword}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-2">
                <h1 className="text-xl font-bold">Forgot your password?</h1>
                <p className="text-sm text-muted-foreground text-center">
                  Enter your registered email and we’ll send you an OTP to reset your password.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Sending OTP..." : "Send Reset OTP"}
                </Button>
              </div>
            </div>
          </form>

          {/* Show masked email alert after success */}
          {maskedEmail && (
            <Alert variant="default" className="mt-6">
              <AlertTitle>OTP Sent</AlertTitle>
              <AlertDescription>
                We have sent a password reset OTP to your email: <strong>{maskedEmail}</strong>
              </AlertDescription>
            </Alert>
          )}

          <div className="text-center text-sm mt-6">
            Remembered your password?{" "}
            <a href="/log-in" className="underline underline-offset-4">
              Login
            </a>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-md p-4">
        <div className="text-center text-xs text-muted-foreground">
          <p>
            By continuing, you agree to our <br />
            <Button variant="link" size="sm" className="text-xs text-black dark:text-white">
              Terms of Service
            </Button>{" "}
            and{" "}
            <Button variant="link" size="sm" className="text-xs text-black dark:text-white">
              Privacy Policy
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;
