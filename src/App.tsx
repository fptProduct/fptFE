import { lazy, Suspense, useMemo } from "react";
import { HelmetProvider } from "react-helmet-async";
import toast, { ToastBar, Toaster } from "react-hot-toast";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v6";
import { IntlProvider } from "use-intl";

import AppLayout from "@/components/layouts/app-layout";
import InitLayout from "@/components/layouts/init-layout";
import ProtectedLayout from "@/components/layouts/protected-layout";
import ScrollToTop from "@/components/layouts/scroll-to-top";
// import DumbPage from "@/components/modules/dashboard/dumb-page/index";
import HomePage from "@/components/modules/home-page/index";

import { RouteNames } from "@/services/app/route-names.ts";

import en from "../messages/en.json";
import fr from "../messages/fr.json";

import CloseButton from "./components/common/close-button.tsx";
import AccountLayout from "./components/layouts/account-layout.tsx";
import AdminRoute from "./components/layouts/admin-route.tsx";
import DashboardLayout from "./components/layouts/dashboard-layout.tsx";
import UserRoute from "./components/layouts/user-route.tsx";
import BillingPage from "./components/modules/account/billing-page/index.tsx";
import InvoicesPage from "./components/modules/account/invoices/index.tsx";
import ManageNotificationsPage from "./components/modules/account/manage-notifications-page/index.tsx";
import OrderTracking from "./components/modules/account/order-tracking-page/index.tsx";
import ProfilePage from "./components/modules/account/profile-page/index.tsx";
import CreateGlowave from "./components/modules/dashboard/create-glowave/index.tsx";
import CustomerAccountsPage from "./components/modules/dashboard/customer-accounts-page/index.tsx";
import DashboardPage from "./components/modules/dashboard/dashboard-page/index.tsx";
import Members from "./components/modules/dashboard/members/index.tsx";
import MesClients from "./components/modules/dashboard/mes-clients/index.tsx";
import MesGloWare from "./components/modules/dashboard/mes-gloWave/index.tsx";
import NotificationModelPage from "./components/modules/dashboard/notification-model-page/index.tsx";
import NotificationPushPage from "./components/modules/dashboard/notification-push-page/index.tsx";
import NotificationsPage from "./components/modules/dashboard/notifications-page/index.tsx";
import ProspectsPage from "./components/modules/dashboard/prospects-page/index.tsx";
import ResellersPage from "./components/modules/dashboard/resellers-page/index.tsx";
import AddressPage from "./components/modules/dashboard/shop-page/address-page.tsx";
import CardPVCPreview from "./components/modules/dashboard/shop-page/card-pvc-preview.tsx";
import CartPage from "./components/modules/dashboard/shop-page/cart-page.tsx";
import ShopPage from "./components/modules/dashboard/shop-page/index.tsx";
import PaymentPage from "./components/modules/dashboard/shop-page/payment-page.tsx";
// import Sponsorship from "./components/modules/dashboard/Sponsorship/index.tsx";
import Statistics from "./components/modules/dashboard/statistiques-page/index.tsx";
import DumbPage from "./components/modules/dumb-page/index.tsx";
import InfoPage from "./components/modules/info-page/index.tsx";
import RefreshKyc from "./components/modules/kyc/refresh-kyc.tsx";
import KycSuccessPage from "./components/modules/kyc/success-page.tsx";
import NotFoundPage from "./components/modules/not-found-page/index.tsx";
// import PolicyPage from "./components/modules/policy-page/index.tsx";
// import ForgotPass from "./components/modules/sign-in/_components/forgot-pass.tsx";
// import HeaderSignin from "./components/modules/sign-in/_components/header-signin.tsx";
// import SignInForm from "./components/modules/sign-in/index.tsx";
import HeaderSignup from "./components/modules/sign-in/_components/basic-profile/header-sign-in.tsx";
import SignIn from "./components/modules/sign-in/index.tsx";
import { ThemeProvider } from "./components/providers/theme-provider";

const StripeElementsLazy = lazy(() =>
  import("./components/providers/stripe-elements-lazy").then((m) => ({
    default: m.StripeElementsLazy,
  })),
);
import SubscriptionGuard from "./components/layouts/subscription-guard.tsx";
import { SubscriptionLimitQueryParam } from "./components/layouts/subscription-limit-popup-queries.tsx";
import { cn } from "./lib/utils.ts";
import { AppActions } from "./services/app/actions.ts";
import { LocaleDefault } from "./services/app/i18n";

import "./App.css";

const router = createBrowserRouter([
  {
    path: RouteNames.Home,
    element: (
      <>
        <ScrollToTop />

        <InitLayout>
          <Suspense fallback={null}>
            <StripeElementsLazy>
              <AppLayout />
            </StripeElementsLazy>
          </Suspense>
        </InitLayout>
      </>
    ),
    children: [
      // PUBLIC
      {
        path: "/popup",
        element: <HomePage />,
      },

      {
        path: RouteNames.Dumb,
        element: <DumbPage />,
      },

      // SIGN IN
      {
        path: RouteNames.SignIn,
        element: <SignIn />,
      },
      {
        path: RouteNames.NotFound,
        element: <NotFoundPage />,
      },
      {
        path: RouteNames.Success,
        element: (
          <ProtectedLayout>
            <KycSuccessPage />
          </ProtectedLayout>
        ),
      },
      {
        path: RouteNames.RefreshKyc,
        element: (
          <ProtectedLayout>
            <RefreshKyc />
          </ProtectedLayout>
        ),
      },

      // DASHBOARD
      {
        path: "/",
        element: (
          <ProtectedLayout>
            <DashboardLayout />
          </ProtectedLayout>
        ),
        children: [
          {
            index: true,
            element: <Navigate to={RouteNames.DashBoard} replace />,
          },
          {
            path: RouteNames.DashBoard,
            element: <DashboardPage />,
          },
          {
            path: RouteNames.MesGloWave,
            children: [
              {
                index: true,
                element: (
                  <UserRoute>
                    <MesGloWare />
                  </UserRoute>
                ),
              },
              {
                path: RouteNames.CreateMesGlowave,
                element: (
                  <UserRoute>
                    <CreateGlowave />
                  </UserRoute>
                ),
              },
            ],
          },
          {
            path: RouteNames.Notifications,

            children: [
              {
                index: true,
                element: (
                  <SubscriptionGuard
                    allowedTiers={["BASIC", "PREMIUM"]}
                    accessDeniedQueryParam={
                      SubscriptionLimitQueryParam.isNotAllowedNotification
                    }
                  >
                    <NotificationsPage />
                  </SubscriptionGuard>
                ),
              },
              {
                path: RouteNames.NotificationPush,
                element: (
                  <SubscriptionGuard
                    allowedTiers={["BASIC", "PREMIUM"]}
                    accessDeniedQueryParam={
                      SubscriptionLimitQueryParam.isNotAllowedNotification
                    }
                  >
                    <NotificationPushPage />
                  </SubscriptionGuard>
                ),
              },
              {
                path: RouteNames.NotificationModel,
                element: (
                  <UserRoute>
                    <SubscriptionGuard
                      allowedTiers={["PREMIUM"]}
                      accessDeniedQueryParam={
                        SubscriptionLimitQueryParam.isNotAllowedCreateNotificationModel
                      }
                    >
                      <NotificationModelPage />
                    </SubscriptionGuard>
                  </UserRoute>
                ),
              },
            ],
          },
          {
            path: RouteNames.Prospects,
            element: (
              <UserRoute>
                <SubscriptionGuard
                  allowedTiers={["BASIC", "PREMIUM"]}
                  accessDeniedQueryParam={
                    SubscriptionLimitQueryParam.isNotAllowedProspects
                  }
                >
                  <ProspectsPage />
                </SubscriptionGuard>
              </UserRoute>
            ),
          },
          {
            path: RouteNames.Shop,
            element: <Outlet />, // removed CartProvider wrapper
            children: [
              {
                index: true,
                element: (
                  <UserRoute>
                    <ShopPage />
                  </UserRoute>
                ),
              },
              {
                path: RouteNames.CardPVCPreview,
                element: (
                  <UserRoute>
                    <CardPVCPreview />
                  </UserRoute>
                ),
              },
              {
                path: RouteNames.Cart,
                element: (
                  <UserRoute>
                    <CartPage />
                  </UserRoute>
                ),
              },
              {
                path: RouteNames.Address,
                element: (
                  <UserRoute>
                    <AddressPage />
                  </UserRoute>
                ),
              },
              {
                path: RouteNames.Payment,
                element: (
                  <UserRoute>
                    <PaymentPage />
                  </UserRoute>
                ),
              },
            ],
          },
          {
            path: RouteNames.Membres,
            element: (
              <UserRoute>
                <SubscriptionGuard
                  allowedTiers={["PREMIUM"]}
                  accessDeniedQueryParam={
                    SubscriptionLimitQueryParam.isNotAllowedMembers
                  }
                >
                  <Members />
                </SubscriptionGuard>
              </UserRoute>
            ),
          },
          // {
          //   path: RouteNames.Sponsorship,
          //   element: (
          //     <UserRoute>
          //       <Sponsorship />
          //     </UserRoute>
          //   ),
          // },
          {
            path: RouteNames.MesClients,
            element: (
              <UserRoute>
                <MesClients />
              </UserRoute>
            ),
          },
          {
            path: RouteNames.Statistiques,
            element: (
              <SubscriptionGuard
                allowedTiers={["BASIC", "PREMIUM"]}
                accessDeniedQueryParam={
                  SubscriptionLimitQueryParam.isNotAllowedStatistics
                }
              >
                <Statistics />
              </SubscriptionGuard>
            ),
          },
          {
            path: RouteNames.CustomerAccounts,
            element: (
              <AdminRoute>
                <CustomerAccountsPage />
              </AdminRoute>
            ),
          },
          {
            path: RouteNames.Resellers,
            element: (
              <AdminRoute>
                <ResellersPage />
              </AdminRoute>
            ),
          },
        ],
      },
      //
      {
        path: RouteNames.Info,
        element: <InfoPage />,
      },

      // {
      //   path: RouteNames.Policy,
      //   element: <PolicyPage />,
      // },

      // ACCOUNT
      {
        path: "/",
        element: (
          <ProtectedLayout>
            <AccountLayout />
          </ProtectedLayout>
        ),
        children: [
          {
            path: RouteNames.Profile,
            element: <ProfilePage />,
          },
          {
            path: RouteNames.Billing,
            element: (
              <UserRoute>
                <BillingPage />
              </UserRoute>
            ),
          },
          {
            path: RouteNames.OrderTracking,
            element: (
              <UserRoute>
                <OrderTracking />
              </UserRoute>
            ),
          },

          {
            path: RouteNames.ManageNotifications,
            element: (
              <UserRoute>
                <ManageNotificationsPage />
              </UserRoute>
            ),
          },
        ],
      },
      {
        path: RouteNames.Invoices,
        element: (
          <UserRoute>
            <InvoicesPage />
          </UserRoute>
        ),
      },
      {
        path: "/",
        element: (
          <div className="flex h-screen flex-col">
            <HeaderSignup />
            <div className="flex-1 flex-center">
              <Outlet />
            </div>
          </div>
        ),
      },

      // {
      //   path: "/",
      //   element: (
      //     <div className="flex h-screen flex-col">
      //       <HeaderSignup />
      //       <div className="flex-1 flex-center">
      //         <Outlet />
      //       </div>
      //     </div>
      //   ),
      //   children: [
      //     {
      //       path: RouteNames.Subscription,
      //       element: <SubscriptionPricing />,
      //     },
      //   ],
      // },

      // DASHBOARD
      // {
      //   path: "/",
      //   element: (
      //     <div className="flex h-screen flex-col">
      //       <SideBar />
      //       <div className="flex-1 flex-center">
      //         <Outlet />
      //       </div>
      //     </div>
      //   ),
      //   children: [
      //     {
      //       path: RouteNames.DashBoard,
      //       element: <DashboardPage />,
      //     },
      //     {
      //       path: RouteNames.MesGloWave,
      //       element: <MesGloWare />,
      //     },
      //   ],
      // },
      // PROTECTED
      {
        element: (
          <ProtectedLayout>
            <Outlet />
          </ProtectedLayout>
        ),
        children: [
          {
            path: RouteNames.Dumb,
            element: <DumbPage />,
          },

          // {
          //   path: "/",
          //   element: (
          //     <div>
          //       Admin Sidebar
          //       <Outlet />
          //     </div>
          //   ),
          //   children: [
          //     {
          //       path: "/dashboard",
          //       element: <div>dashboard</div>,
          //     },

          //     {
          //       path: "/dashboard-users",
          //       element: <div>users</div>,
          //     },
          //   ],
          // },
          {
            path: "/",
            element: (
              <div>
                <Outlet />
                <footer>footer</footer>
              </div>
            ),
            children: [
              {
                path: "/user",
                element: <div>user</div>,
              },
              {
                path: "/account",
                element: <div>account</div>,
              },
            ],
          },
        ],
      },
    ],
  },

  // {
  //   path: RouteNames.Info,
  //   element: <InfoPage />,
  // },
]);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      retryOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false,
    },
  },
});

function App() {
  const getLocale = AppActions.getLocale();

  const messages = useMemo(() => {
    if (getLocale === "en") return en;
    return fr;
  }, [getLocale]);

  // useEffect(() => {
  //   const handleBeforeInstall = (e: any) => {
  //     e.preventDefault();
  //     (window as any).deferredPrompt = e;
  //     console.log("beforeinstallprompt fired");
  //   };

  //   window.addEventListener("beforeinstallprompt", handleBeforeInstall);

  //   return () => {
  //     window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  //   };
  // }, []);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        {/* <ReactQueryDevtools initialIsOpen={false} /> */}

        <HelmetProvider>
          <NuqsAdapter>
            <IntlProvider
              locale={getLocale || LocaleDefault}
              messages={messages}
            >
              <ThemeProvider>
                <Toaster
                  position="bottom-right"
                  toastOptions={{ duration: 6000 }}
                >
                  {(t) => (
                    <ToastBar
                      toast={t}
                      style={{
                        padding: "0px",
                        backdropFilter: "blur(30px)",
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      {({ message }) => (
                        <div
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl border bg-transparent p-5 text-sm text-lavenderGray",
                            t.type === "success"
                              ? "border-jungleGreen"
                              : t.type === "error"
                                ? "border-red-500"
                                : "border-gray-500",
                          )}
                        >
                          <div className="flex-1 [&>div]:m-0">{message}</div>
                          {t.type !== "loading" && (
                            <CloseButton
                              onClose={() => {
                                toast.dismiss(t.id);
                              }}
                              className="self-start"
                            />
                          )}
                        </div>
                      )}
                    </ToastBar>
                  )}
                </Toaster>

                <RouterProvider router={router} />
              </ThemeProvider>
            </IntlProvider>
          </NuqsAdapter>
        </HelmetProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
