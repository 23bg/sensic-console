/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import ROUTES from "@/constant/route.constant";
import { ComponentType, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function withAuth(Component: React.FC<ComponentType>) {
  return function AuthComponent(props: any) {
    const router = useNavigate();

    useEffect(() => {
      const token = sessionStorage.getItem("token"); // Read token from session

      if (!token) {
        router(ROUTES.LOG_IN); // Redirect if no token
      }
    }, [router]);

    return <Component {...props} />;
  };
}
