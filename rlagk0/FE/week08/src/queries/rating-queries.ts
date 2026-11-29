import { queryOptions } from "@tanstack/react-query";
import { getMemberRatings } from "@/api/members/get-member-ratings";

export const ratingQueries = {
    byMember: (memberId: number | null) =>
        queryOptions({
            queryKey: ["members", memberId, "ratings"],
            queryFn: () => getMemberRatings(memberId!),
        }),
};
