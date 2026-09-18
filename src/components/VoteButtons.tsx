"use client";

import { useState, useTransition } from "react";
import { ArrowBigUp, ArrowBigDown } from "lucide-react";
import { voteThread } from "@/lib/actions";
import { Dictionary } from "@/i18n/dictionaries";

export default function VoteButtons({
  threadId,
  categorySlug,
  initialUpvotes,
  locale,
  dict,
}: {
  threadId: string;
  categorySlug: string;
  initialUpvotes: number;
  locale: string;
  dict: Dictionary;
}) {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [myVote, setMyVote] = useState<1 | -1 | 0>(0);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function vote(value: 1 | -1) {
    const delta = myVote === value ? -value : value - myVote;
    setUpvotes((u) => u + delta);
    setMyVote(myVote === value ? 0 : value);
    setError(null);

    startTransition(async () => {
      const res = await voteThread(threadId, categorySlug, value, locale);
      if (res?.error) setError(res.error);
    });
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={() => vote(1)}
        disabled={pending}
        aria-label={dict.vote.up}
        className={`rounded p-1 transition hover:bg-surface-2 ${myVote === 1 ? "text-accent" : "text-muted"}`}
      >
        <ArrowBigUp size={20} />
      </button>
      <span className="text-sm font-semibold">{upvotes}</span>
      <button
        onClick={() => vote(-1)}
        disabled={pending}
        aria-label={dict.vote.down}
        className={`rounded p-1 transition hover:bg-surface-2 ${myVote === -1 ? "text-danger" : "text-muted"}`}
      >
        <ArrowBigDown size={20} />
      </button>
      {error && <span className="max-w-[70px] text-center text-[9px] text-danger">{error}</span>}
    </div>
  );
}
