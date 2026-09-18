import { BadgeCheck } from "lucide-react";
import { isVerified } from "@/lib/verified";

export default function AuthorName({
  name,
  authorId,
  className = "",
}: {
  name: string;
  authorId: string;
  className?: string;
}) {
  const verified = isVerified(authorId);

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {verified ? `@${name}` : name}
      {verified && (
        <BadgeCheck
          size={14}
          className="shrink-0 fill-accent-2 text-background"
          aria-label="Verified"
        />
      )}
    </span>
  );
}
