"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { isHTTPError } from "ky";
import { useAuthStore } from "@/stores/auth-store";

const ONE_MINUTE = 60 * 1000;
// 인증 오류(401)와 없는 데이터(404)는 다시 요청해도 결과가 같으므로 재시도하지 않음
const NO_RETRY_STATUSES = [401, 404];
const MAX_RETRY_COUNT = 3;

function createQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: ONE_MINUTE,
                retry: (failureCount, error) => {
                    if (
                        isHTTPError(error) &&
                        NO_RETRY_STATUSES.includes(error.response.status)
                    ) {
                        return false;
                    }
                    return failureCount < MAX_RETRY_COUNT;
                },
            },
        },
    });
}

export function Providers({ children }: { children: ReactNode }) {
    const [queryClient] = useState(createQueryClient);

    useEffect(() => {
        useAuthStore.persist.rehydrate();
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}
