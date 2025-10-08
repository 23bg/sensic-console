"use client";

import React, { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Settings, Headphones, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import { fetchUserById } from "@/store/user.store";

export default function PersonalProfileScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, loading, error } = useSelector(
    (state: RootState) => state.user
  );

  useEffect(() => {
    const userId = "6898b4117b4179ba8d8a6aea"; // TODO: get from auth/session
    dispatch(fetchUserById(userId));
  }, [dispatch]);

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setNotifications(currentUser.notificationsEnabled ?? true);
    }
  }, [currentUser]);

  if (loading) return <div>Loading user profile...</div>;
  if (error) return <div>Error loading user: {error}</div>;

  const fullName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "Unknown User";

  return (
    <div className="container mx-auto p-6 flex flex-col items-center text-center text-black dark:text-white space-y-5">
      <div className="flex justify-center items-center space-x-3">
        <Avatar className="w-32 h-32 mb-4 border-2 border-zinc-500 flex justify-center items-center">
          {currentUser?.avatarDetails?.url ? (
            <img
              src={currentUser.avatarDetails.url}
              alt={`${fullName} avatar`}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User2 className="text-black dark:text-white h-10 w-10" />
          )}
        </Avatar>
        <div className="text-start">
          <h2 className="text-2xl font-semibold">{fullName}</h2>
          <p className="text-gray-500 dark:text-gray-400">
            {currentUser?.email || "Email not provided"}
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            {currentUser?.city || "City not available"}
          </p>
        </div>
      </div>

      {/* Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <span>Dark Mode</span>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <span>Email Notifications</span>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <span>Enable 2FA</span>
            <Switch checked={twoFactorAuth} onCheckedChange={setTwoFactorAuth} />
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <Card className="border rounded-lg p-4 shadow-md w-full">
        <CardContent className="p-0">
          <h3 className="text-lg font-semibold text-left">Manage Account</h3>
          <p className="text-gray-500 dark:text-gray-400 text-left">
            Update your email, profile picture, and other settings.
          </p>
          <Button className="mt-4">
            <Settings className="w-5 h-5 mr-2" /> Edit Profile
          </Button>
        </CardContent>
      </Card>

      <Card className="border rounded-lg p-4 shadow-md w-full">
        <CardContent className="p-0">
          <h3 className="text-lg font-semibold text-left">Need Help?</h3>
          <p className="text-gray-500 dark:text-gray-400 text-left">
            Our support team is available 24/7. Reach out for any IoT-related issues.
          </p>
          <Button className="mt-4">
            <Headphones className="w-5 h-5 mr-2" /> Contact Support
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
