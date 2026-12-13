import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import ComponentLayout from "../layouts/ComponentLayout";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import TemplatesPage from "../pages/TemplatesPage";
import ButtonPage from "../pages/components/ButtonPage";
import CardPage from "@/pages/components/CardPage";
import ModalPage from "@/pages/components/ModalPage";
import InputPage from "@/pages/components/InputPage";
import NavbarPage from "@/pages/components/NavbarPage";
import CarouselPage from "@/pages/components/CarouselPage";
import TooltipPage from "@/pages/components/TooltipPage";
import LayoutPage from "@/pages/components/LayoutPage";
import AccordionPage from "@/pages/components/AccordionPage";
import AlertPage from "@/pages/components/AlertPage";
import BadgePage from "@/pages/components/BadgePage";
import TabsPage from "@/pages/components/TabsPage";
import SwitchPage from "@/pages/components/SwitchPage";
import ProgressPage from "@/pages/components/ProgressPage";

type Props = {};

const AppRouter = ({}: Props) => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "about",
          element: <AboutPage />,
        },
        {
          path: "templates",
          element: <TemplatesPage />,
        },
        {
          path: "components",
          element: <ComponentLayout />,
          children: [
            {
              index: true,
              element: <Navigate to="button" replace />,
            },
            {
              path: "button",
              element: <ButtonPage />,
            },
            {
              path: "card",
              element: <CardPage />,
            },
            {
              path: "modal",
              element: <ModalPage />,
            },
            {
              path: "input",
              element: <InputPage />,
            },
            {
              path: "navbar",
              element: <NavbarPage />,
            },
            {
              path: "carousel",
              element: <CarouselPage />,
            },
            {
              path: "tooltip",
              element: <TooltipPage />,
            },
            {
              path: "layout",
              element: <LayoutPage />,
            },
            {
              path: "accordion",
              element: <AccordionPage />,
            },
            {
              path: "alert",
              element: <AlertPage />,
            },
            {
              path: "badge",
              element: <BadgePage />,
            },
            {
              path: "tabs",
              element: <TabsPage />,
            },
            {
              path: "switch",
              element: <SwitchPage />,
            },
            {
              path: "progress",
              element: <ProgressPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
