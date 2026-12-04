/**
 * Preview-only note for copy that still needs Gemma's approval.
 * Netlify sets NEXT_PUBLIC_DRAFT_REVIEW on deploy previews and branch deploys.
 * Production builds do not set it, so this renders nothing there.
 */
export function DraftReviewNotice({ items }: { items: readonly string[] }) {
  if (process.env.NEXT_PUBLIC_DRAFT_REVIEW !== "1") return null;

  return (
    <aside
      className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-amber-950"
      role="note"
      aria-label="Draft for Gemma to approve"
    >
      <div className="mx-auto w-full max-w-3xl min-w-0">
        <p className="text-sm font-semibold leading-snug break-words">
          DRAFT for Gemma to approve. Preview only, not for publishing.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-snug">
          {items.map((item) => (
            <li key={item} className="min-w-0 break-words">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
