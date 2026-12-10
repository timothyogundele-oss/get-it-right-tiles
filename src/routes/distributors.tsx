import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/distributors")({
  beforeLoad: () => {
    throw redirect({ to: "/showrooms" });
  },
  component: () => null,
});
