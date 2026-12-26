import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage })),
);
const HelloPage = lazy(() =>
  import("./pages/HelloPage").then((module) => ({ default: module.HelloPage })),
);
const PortfolioPage = lazy(() =>
  import("./pages/PortfolioPage").then((module) => ({ default: module.PortfolioPage })),
);
const ExperiencePage = lazy(() =>
  import("./pages/ExperiencePage").then((module) => ({ default: module.ExperiencePage })),
);
const ResearchPage = lazy(() =>
  import("./pages/ResearchPage").then((module) => ({ default: module.ResearchPage })),
);
const WritingPage = lazy(() =>
  import("./pages/WritingPage").then((module) => ({ default: module.WritingPage })),
);
const VisualPortfolioPage = lazy(() =>
  import("./pages/VisualPortfolioPage").then((module) => ({ default: module.VisualPortfolioPage })),
);
const InteractPage = lazy(() =>
  import("./pages/InteractPage").then((module) => ({ default: module.InteractPage })),
);

function page(Page) {
  return (
    <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
      <Page />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: page(HomePage) },
      { path: "hello", element: page(HelloPage) },
      { path: "portfolio", element: page(PortfolioPage) },
      { path: "experience", element: page(ExperiencePage) },
      { path: "research", element: page(ResearchPage) },
      { path: "writing", element: page(WritingPage) },
      { path: "visual-portfolio", element: page(VisualPortfolioPage) },
      { path: "atelier", element: page(InteractPage) },
    ],
  },
]);
