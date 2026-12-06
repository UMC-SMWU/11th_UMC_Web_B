import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MemberInfo } from "@/api/members/me";
import { updateMe } from "@/api/members/update-me";
import { ME_QUERY_KEY } from "./use-me-query";

export function useUpdateMeMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateMe,
        onSuccess: (response) => {
            queryClient.setQueryData<MemberInfo>(ME_QUERY_KEY, response.result);
        },
    });
}
