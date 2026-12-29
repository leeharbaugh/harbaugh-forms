import type { Metadata } from "next";
import Link from "next/link";
import { MemoHistory } from "@/components/contacts/memo-history";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Follow-ups | Harbaugh Forms" };

export default function FollowUpsPage() {
  return (
    <div className="flex w-full max-w-6xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Contact follow-ups</h1>
        <Button asChild variant="outline"><Link href="/contacts">Back to contacts</Link></Button>
      </div>
      <MemoHistory scope={{ kind: "follow-ups" }} />
    </div>
  );
}
