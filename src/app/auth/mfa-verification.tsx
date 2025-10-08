import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { API } from "@/api/api-constants";
import ROUTES from "@/constant/route.constant";

const MfaVerificationScreen: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    if (!storedEmail) {
      toast.error("No email found. Please login first.");
      navigate(ROUTES.LOG_IN);
      return;
    }
    setEmail(storedEmail);
  }, [navigate]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Call login-otp endpoint (passwordless or MFA OTP verification)
      const response = await fetch(API.AUTH.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          otp,
          // If your backend requires password too for MFA, add password here
          // password: "userPasswordIfNeeded",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Login successful!");
        sessionStorage.removeItem("email");
        sessionStorage.setItem("token", data.accessToken);
        // Store user info if needed
        navigate(ROUTES.ROOT);
      } else {
        setError(data.message || "Invalid or expired OTP.");
        toast.error(data.message || "OTP verification failed.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-xl font-bold">MFA Verification</h1>
            <p className="text-center text-sm text-muted-foreground">
              Enter the 6-digit code sent to your email <br />
              <strong>{email}</strong>
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="otp">One-Time Password (OTP)</Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter 6-digit code"
              required
              maxLength={6}
              pattern="\d{6}"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              autoFocus
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button type="submit" className="w-full" disabled={otp.length !== 6 || loading}>
            {loading ? "Verifying..." : "Verify"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default MfaVerificationScreen;
