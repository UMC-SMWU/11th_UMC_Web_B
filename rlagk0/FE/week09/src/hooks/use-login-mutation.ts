import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { login } from "@/api/auth/login";
import { useAuthStore } from "@/stores/auth-store";
import { favoriteQueries } from "@/queries/favorite-queries";
import { ME_QUERY_KEY } from "./use-me-query";

export function useLoginMutation() {
    const queryClient = useQueryClient();
    const router = useRouter();
    const setAccessToken = useAuthStore((state) => state.setAccessToken);

    return useMutation({
        mutationFn: login,
        onSuccess: (response) => {
            setAccessToken(response.result.accessToken);
            queryClient.removeQueries({ queryKey: favoriteQueries.all() });
            queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY });
            router.push("/");
        },
    });
}
