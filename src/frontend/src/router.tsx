import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

const HomePage = lazy(() =>
  import("./pages/Home").then((m) => ({ default: m.HomePage })),
);
const ToolsPage = lazy(() =>
  import("./pages/Tools").then((m) => ({ default: m.ToolsPage })),
);
const StorePage = lazy(() =>
  import("./pages/Store").then((m) => ({ default: m.StorePage })),
);
const BlogPage = lazy(() =>
  import("./pages/Blog").then((m) => ({ default: m.BlogPage })),
);
const ApiToolPage = lazy(() =>
  import("./pages/ApiTool").then((m) => ({ default: m.ApiToolPage })),
);
const BlogPostPage = lazy(() =>
  import("./pages/BlogPost").then((m) => ({ default: m.BlogPostPage })),
);
const AdminPage = lazy(() =>
  import("./pages/Admin").then((m) => ({ default: m.AdminPage })),
);
const AccountPage = lazy(() =>
  import("./pages/Account").then((m) => ({ default: m.AccountPage })),
);
const SuperbrainPage = lazy(() =>
  import("./pages/Superbrain").then((m) => ({ default: m.SuperbrainPage })),
);

function PageLoader() {
  return (
    <div className="container mx-auto px-4 py-16 space-y-4">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-4 w-96" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-48 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const toolsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/tools",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ToolsPage />
    </Suspense>
  ),
});

const storeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/store",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <StorePage />
    </Suspense>
  ),
});

const blogRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/blog",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogPage />
    </Suspense>
  ),
});

const blogPostRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/blog/$postId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogPostPage />
    </Suspense>
  ),
});

const apiToolRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/api-tool",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ApiToolPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const accountRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/account",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AccountPage />
    </Suspense>
  ),
});

const superbrainRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/superbrain",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SuperbrainPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    toolsRoute,
    storeRoute,
    blogRoute,
    blogPostRoute,
    apiToolRoute,
    adminRoute,
    accountRoute,
    superbrainRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
