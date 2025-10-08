import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import { loginWithOtp, clearError, clearMessage } from "@/store/auth.store";
import ROUTES from "@/constant/route.constant";

const VerificationScreen: React.FC = () => {
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { accessToken, loading, error, message, user } = useAppSelector((state) => state.auth);

  // Load email from sessionStorage on mount
  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    if (!storedEmail) {
      toast.error("No email found. Redirecting to login...");
      navigate(ROUTES.LOG_IN);
    } else {
      setEmail(storedEmail);
      // Optionally: You can dispatch sendLoginOtp here if you want OTP sent on mount
      // dispatch(sendLoginOtp({ email: storedEmail }));
    }
  }, [navigate]);

  // Handle Redux error messages
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  // Handle Redux success messages
  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
    }
  }, [message, dispatch]);

  // Redirect on successful login
  useEffect(() => {
    if (user && user.email) {
      sessionStorage.setItem("token", accessToken || "");
      sessionStorage.removeItem("email");
      navigate(ROUTES.ROOT);
    }
  }, [user, navigate]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits.");
      return;
    }

    dispatch(loginWithOtp({ email, otp }));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <Toaster />
      <div className="w-full max-w-sm text-center">
        <h1 className="text-xl font-bold">Enter OTP</h1>
        <p className="text-sm text-gray-600">A 6-digit code was sent to {email}</p>

        <form onSubmit={handleVerify} className="mt-6 space-y-6 w-full flex flex-col items-center">
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            {[0,1,2,3,4,5].map(i => (
              <InputOTPGroup key={i}>
                <InputOTPSlot index={i} />
              </InputOTPGroup>
            ))}
          </InputOTP>

          <Button type="submit" className="w-full max-w-sm" disabled={otp.length !== 6 || loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>

        {/* Removed resend button completely */}

      </div>

      {/* Fixed Bottom Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-md p-4">
        <div className="text-center text-xs text-muted-foreground">
          <p>
            By clicking continue, you agree to our <br />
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

export default VerificationScreen;
