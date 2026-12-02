import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import Buyers from "../pages/buyers/page";
import Sellers from "../pages/sellers/page";
import Neighborhoods from "../pages/neighborhoods/page";
import AreaPage from "../pages/neighborhoods/area/page";
import Philanthropy from "../pages/philanthropy/page";
import Events from "../pages/events/page";
import HowlOWeen from "../pages/events/howl-o-ween/page";
import FoodDrive from "../pages/events/studio-city-food-drive/page";
import Resources from "../pages/resources/page";
import Contact from "../pages/contact/page";
import Schedule from "../pages/schedule/page";
import Listings from "../pages/listings/page";
import PropertyDetail from "../pages/listings/slug/page";
import Blog from "../pages/blog/page";
import BlogArticle from "../pages/blog/slug/page";
import Account from "../pages/account/page";
import { PrivacyPolicy, TermsOfUse, Accessibility } from "../pages/legal/page";

// Private analytics, in its own chunk so ordinary visitors never download it.
const DashboardApp = lazy(() => import("../pages/dashboard/DashboardApp"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/buyers",
    element: <Buyers />,
  },
  {
    path: "/privacy-policy",
    element: <PrivacyPolicy />,
  },
  {
    path: "/terms-of-use",
    element: <TermsOfUse />,
  },
  {
    path: "/accessibility",
    element: <Accessibility />,
  },
  {
    path: "/sellers",
    element: <Sellers />,
  },
  {
    path: "/neighborhoods",
    element: <Neighborhoods />,
  },
  {
    path: "/neighborhoods/:slug",
    element: <AreaPage />,
  },
  {
    path: "/philanthropy",
    element: <Philanthropy />,
  },
  {
    path: "/events",
    element: <Events />,
  },
  {
    path: "/events/howl-o-ween",
    element: <HowlOWeen />,
  },
  {
    path: "/events/studio-city-food-drive",
    element: <FoodDrive />,
  },
  {
    path: "/resources",
    element: <Resources />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/schedule",
    element: <Schedule />,
  },
  {
    path: "/listings",
    element: <Listings />,
  },
  {
    path: "/listings/:slug",
    element: <PropertyDetail />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogArticle />,
  },
  {
    path: "/account",
    element: <Account />,
  },
  {
    path: "/dashboard/*",
    element: (
      <Suspense fallback={null}>
        <DashboardApp />
      </Suspense>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
