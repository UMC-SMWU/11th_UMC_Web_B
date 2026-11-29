import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { login } from "@/api/auth/login";
import { useAuthStore } from "@/stores/auth-store";
import { ME_QUERY_KEY } from "./use-me-query";

export function useLoginMutation() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const setAccessToken = useAuthStore((state) => state.setAccessToken);

    return useMutation({
        mutationFn: login,
        onSuccess: (response) => {
            setAccessToken(response.result.accessToken);
            queryClient.removeQueries({ queryKey: ["favorites"] });
            queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY });
            navigate({ to: "/" });
        },
    });
}
