import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login, clearError, clearMessage, sendLoginOtp } from "@/store/auth.store";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import ROUTES from "@/constant/route.constant";

const LogInScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isOtpMode, setIsOtpMode] = useState(false);

  const { user, loading, accessToken, error, message } = useAppSelector((state) => state.auth);

  console.log(accessToken)

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      navigate(ROUTES.ROOT);
    }
  }, [navigate]);

  useEffect(() => {
    if (user?.email && accessToken) {
      sessionStorage.setItem("token", accessToken);
      sessionStorage.setItem("email", user.email);
      navigate(ROUTES.ROOT);
    }
  }, [user, accessToken, navigate]);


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

      if (isOtpMode) {
        // OTP sent, navigate to verification page
        sessionStorage.setItem("email", email);
        navigate(ROUTES.VERIFICATION);
      }
    }
  }, [message, dispatch, navigate, email, isOtpMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    if (isOtpMode) {
      dispatch(sendLoginOtp({ email }));
    } else {
      if (!password) {
        toast.error("Please enter your password");
        return;
      }
      dispatch(login({ email, password }));
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-6 md:p-10">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="flex flex-col items-center gap-4 mb-6">
          <a
            href="#"
            aria-label="sensic Logo"
            className="flex items-center gap-2 font-semibold text-2xl text-indigo-600"
          >
            {/* Your Logo SVG/Icon can go here */}
            <span>sensic</span>
          </a>
          <h1 className="text-2xl font-bold">
            {isOtpMode ? "Login with OTP" : "Sign in to your account"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="email" className="block mb-1 font-medium text-gray-700">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              className="w-full"
            />
          </div>

          {!isOtpMode && (
            <>
              <div>
                <Label htmlFor="password" className="block mb-1 font-medium text-gray-700">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                  className="w-full"
                />
              </div>

              <div className="text-right">
                <a
                  href="/forgot-password"
                  className="text-sm text-indigo-600 hover:text-indigo-800 underline"
                >
                  Forgot password?
                </a>
              </div>
            </>
          )}

          <Button
            type="submit"
            className="w-full py-2"
            disabled={loading}
          >
            {loading ? (isOtpMode ? "Sending OTP..." : "Logging in...") : (isOtpMode ? "Send OTP" : "Login")}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          {isOtpMode ? "Want to login with password? " : "Or login with OTP instead? "}
          <button
            type="button"
            onClick={() => setIsOtpMode(!isOtpMode)}
            className="text-indigo-600 hover:text-indigo-800 underline font-medium"
            disabled={loading}
          >
            {isOtpMode ? "Use password" : "Use OTP"}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <a href="/sign-up" className="underline text-indigo-600 hover:text-indigo-800 font-medium">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default LogInScreen;
