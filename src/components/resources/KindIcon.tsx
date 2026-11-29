import type { ResourceKind } from "@/content/types";

const PATHS: Record<ResourceKind, React.ReactNode> = {
  // globe
  website: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM2.5 10h15M10 2.5c2 2.2 3 4.7 3 7.5s-1 5.3-3 7.5c-2-2.2-3-4.7-3-7.5s1-5.3 3-7.5z" />,
  // open book with "Aa"
  dictionary: <path d="M10 5.5C8.5 4.3 6.3 3.8 3 4v11c3.3-.2 5.5.3 7 1.5 1.5-1.2 3.7-1.7 7-1.5V4c-3.3-.2-5.5.3-7 1.5zM10 5.5v11" />,
  // play button
  video: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM8.5 7.2v5.6l4.5-2.8-4.5-2.8z" />,
  // closed book
  book: <path d="M5 3.5h9.5v13H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5zM3.5 14.5A1.5 1.5 0 0 1 5 13h9.5" />,
  // pencil on paper
  exercise: <path d="M4 16l.8-3.6 8.7-8.7a1.7 1.7 0 0 1 2.4 0l.4.4a1.7 1.7 0 0 1 0 2.4l-8.7 8.7L4 16zM12 5.2l2.8 2.8" />,
};

/** Line icon of a resource kind (decorative: the kind is always written next to it). */
export function KindIcon({ kind, className = "h-5 w-5" }: { kind: ResourceKind; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[kind]}
    </svg>
  );
}
