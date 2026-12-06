import { queryOptions } from "@tanstack/react-query";
import { getMemberRatings } from "@/api/members/get-member-ratings";

export const ratingQueries = {
    byMember: (memberId: number | null) =>
        queryOptions({
            queryKey: ["members", memberId, "ratings"],
            queryFn: () => getMemberRatings(memberId!),
            // memberId가 없으면 members/null/ratings로 요청이 나가지 않도록 여기서 막아요.
            enabled: memberId !== null,
        }),
};
