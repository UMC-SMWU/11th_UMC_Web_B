"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export function ProtectedLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const accessToken = useAuthStore((state) => state.accessToken);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);
    const isLoggedOut = useAuthStore((state) => state.isLoggedOut);

    useEffect(() => {
        if (hasHydrated && !accessToken) {
            router.replace(isLoggedOut ? "/" : "/login");
        }
    }, [hasHydrated, accessToken, isLoggedOut, router]);

    if (!hasHydrated || !accessToken) {
        return (
            <main className="flex-1">
                <p className="py-20 text-center text-[#727887]">
                    로그인 정보를 확인하는 중이에요.
                </p>
            </main>
        );
    }

    return children;
}
