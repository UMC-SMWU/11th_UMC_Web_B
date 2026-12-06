import type { Metadata } from "next";
import { MyPageEdit } from "@/views/members/my-page-edit";

export const metadata: Metadata = {
    title: "내 정보 수정",
};

export default function MyEditRoute() {
    return <MyPageEdit />;
}
