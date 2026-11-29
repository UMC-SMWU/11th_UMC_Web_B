import { createFileRoute, redirect } from "@tanstack/react-router";
import { ProtectedLayout } from "@/components/layout/protected-layout";
import { useAuthStore } from "@/stores/auth-store";

export const Route = createFileRoute("/(protected)")({
    beforeLoad: () => {
        if (!useAuthStore.getState().accessToken) {
            throw redirect({ to: "/login" });
        }
    },
    component: ProtectedLayout,
});
