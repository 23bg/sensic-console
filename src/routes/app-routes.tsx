import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import DashboardLayout from '@/layout/dashboard-layout';
import ROUTES from './constants-routes';
import DetailDeviceScreen from '@/app/dashboard/devices/detail-device-screen';
import LogInScreen from '@/app/auth/log-in';
import SignUpScreen from '@/app/auth/sign-up';
import ForgotPasswordScreen from '@/app/auth/forgot-password';
import VerificationScreen from '@/app/auth/verification';
import InviteUsersScreen from '@/app/other/invite-screen';
import ErrorScreen from '@/app/other/error-screen';
import ResetPasswordScreen from '@/app/auth/reset-password';
import DeviceLayout from '@/layout/device-layout';
import ListDevices from '@/app/devices/list-devices';
import ListMembers from '@/app/devices/list-members';

const routes = createBrowserRouter([
  // Auth Routes
  {
    path:ROUTES.LOG_IN,
    element:<LogInScreen/>
  },
  {
    path:ROUTES.SIGN_UP,
    element:<SignUpScreen/>
  },
  {
    path:ROUTES.FORGOT_PASSWORD,
    element:<ForgotPasswordScreen/>
  },
  {
    path:ROUTES.RESET_PASSWORD,
    element:<ResetPasswordScreen/>
  },
  {
    path:ROUTES.VERIFICATION,
    element:<VerificationScreen/>
  },

  // Dashboard Routes
  {
    path: ROUTES.ROOT,
    element: <DeviceLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <ListDevices />,
      },
      {
        path: ROUTES.MEMBERS,
        element: <ListMembers />,
      },
      {
        path: 'devices/:deviceId',
        element: <DashboardLayout/>,
        children: [
          {
            element: <DetailDeviceScreen />,
          },
        ]
      },
      
    ],
  },
  // Invite Routes
  {
    path:ROUTES.INVITE,
    element:<InviteUsersScreen/>
  },

  // Error Routes
  {
    path: ROUTES.NOT_FOUND,
    element: <ErrorScreen/>,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
