import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ratingMutations } from "@/queries/rating-mutations";

export function useCreateRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();
    return useMutation(ratingMutations.create(queryClient, memberId));
}

export function useUpdateRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();
    return useMutation(ratingMutations.update(queryClient, memberId));
}

export function useDeleteRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();
    return useMutation(ratingMutations.delete(queryClient, memberId));
}
