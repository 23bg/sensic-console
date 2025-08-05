import React, { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { API } from "@/api/api-constants";

const ResetPasswordScreen: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(API.AUTH.RESET_PASSWORD, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Password reset link sent to your email.");
        navigate("/login");
      } else {
        setError(data.msg || "Failed to send reset link.");
        toast.error(data.msg || "Reset failed.");
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-xl font-bold">Reset Password</h1>
              <p className="text-sm text-muted-foreground text-center">
                Enter your registered email and we'll send you a reset link.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <Button type="submit" className="w-full" disabled={!email || loading}>
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </div>

            <div className="text-center text-sm">
              Remembered your password?{" "}
              <a href="/login" className="underline underline-offset-4">
                Log in
              </a>
            </div>
          </form>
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
    </div>
  );
};

export default ResetPasswordScreen;
