import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ROUTES from '../constant/route.constant';
import LogInScreen from '@/app/auth/log-in';
import SignUpScreen from '@/app/auth/sign-up';
import ForgotPasswordScreen from '@/app/auth/forgot-password';
import VerificationScreen from '@/app/auth/verification';
import ResetPasswordScreen from '@/app/auth/reset-password';
import DeviceLayout from '@/layout/device-layout';
import ListDevices from '@/app/devices/list-devices';
import HomeScreen from '@/app/home/home-screen';
import PersonalProfileScreen from '@/app/users/detail.user';
import OrganizationProfileScreen from '@/app/profile/organization-profile';
import ContactScreen from '@/app/support/contact-screen';
import HelpCenterScreen from '@/app/support/help-center-screen';
import FAQsScreen from '@/app/support/faqs-screen';
import MfaVerificationScreen from '@/app/auth/mfa-verification';
import DetailDeviceScreen from '@/app/devices/detail.device';
import ErrorScreen from '@/app/other/error-screen';
import IntegrationScreen from '@/app/integrations/home.integration';
import ListUsers from '@/app/users/list.users';
import UsagesScreen from '@/app/usages/usages-screen';
import SettingsPage from '@/app/settings/settings';

const routes = createBrowserRouter([
  // Auth Routes
  {
    path: ROUTES.LOG_IN,
    element: <LogInScreen />
  },
  {
    path: ROUTES.SIGN_UP,
    element: <SignUpScreen />
  },
  {
    path: ROUTES.FORGOT_PASSWORD,
    element: <ForgotPasswordScreen />
  },
  {
    path: ROUTES.RESET_PASSWORD,
    element: <ResetPasswordScreen />
  },
  {
    path: ROUTES.VERIFICATION,
    element: <VerificationScreen />
  },
  {
    path: ROUTES.MFA_VERIFICATION,
    element: <MfaVerificationScreen />
  },

  // Dashboard Routes
  {
    path: ROUTES.ROOT,
    element: <DeviceLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomeScreen />,
      },
      {
        path: ROUTES.DEVICES.LIST,
        element: <ListDevices />,
      },
      {
        path: ROUTES.DEVICES.DETAIL,
        element: <DetailDeviceScreen />,
      },
      {
        path: ROUTES.USERS,
        element: <ListUsers />,
      },

      {
        path: ROUTES.INTEGRATION,
        element: <IntegrationScreen />,
      },
      {
        path: ROUTES.USAGES,
        element: <UsagesScreen />,
      },
      {
        path: ROUTES.SETTINGS,
        element: <SettingsPage />,
      },
      {
        path: ROUTES.HELP_CENTER,
        element: <HelpCenterScreen />,
      },
      {
        path: ROUTES.CONTACT,
        element: <ContactScreen />,
      },
      {
        path: ROUTES.FAQs,
        element: <FAQsScreen />,
      },
      {
        path: ROUTES.PROFILE,
        element: <PersonalProfileScreen />,
      },
      {
        path: ROUTES.PROFILE_ORG,
        element: <OrganizationProfileScreen />,
      },

    ],
  },

  // Error Routes
  {
    path: ROUTES.NOT_FOUND,
    element: <ErrorScreen />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
