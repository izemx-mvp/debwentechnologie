import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/produits")({
  component: ProductsLayout,
});

function ProductsLayout() {
  return <Outlet />;
}
