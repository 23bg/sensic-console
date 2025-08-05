// ErrorScreen.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function ErrorScreen() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-500">404 - Page Not Found</h1>
        <p className="text-lg text-gray-600 mt-4">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="mt-6">Go Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
