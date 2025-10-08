import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import { resetPassword, clearError, clearMessage } from "@/store/auth.store";
import ROUTES from "@/constant/route.constant";

const ResetPasswordScreen: React.FC = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading, error, message } = useAppSelector((state) => state.auth);

  const [searchParams] = useSearchParams();
  
  const token = searchParams.get("token") || "";


  useEffect(() => {
    if (!token) {
      toast.error("Reset token is missing.");
      navigate(ROUTES.LOG_IN);
    }
  }, [token, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
      navigate(ROUTES.LOG_IN);
    }
  }, [message, dispatch, navigate]);

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword) {
      toast.error("Please enter a new password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    dispatch(resetPassword({ token, newPassword }));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <form onSubmit={handleResetPassword} className="space-y-6">
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-xl font-bold">Reset Password</h1>
            <p className="text-sm text-muted-foreground text-center">
              Enter your new password to reset your account password.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </div>
        </form>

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
