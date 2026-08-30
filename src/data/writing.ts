import type { ComponentType } from "react";
import OnlyTheWordsLie, { meta as onlyTheWordsLieMeta } from "@/content/writing/only-the-words-lie";
import AuthorityDirection, { meta as authorityDirectionMeta } from "@/content/writing/authority-direction";
import DeltaPrompting, { meta as deltaPromptingMeta } from "@/content/writing/jailbreaking-with-activations";

export interface PostSection {
  id: string;
  label: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  subtitle?: string;
  /** e.g. "Research note", "Essay", "Paper summary" */
  kind: string;
  /** Human-readable, e.g. "Aug 2026" */
  date: string;
  readingTime: number;
  tags?: string[];
  /** Short teaser for the listing page */
  teaser: string;
  /** Optional hero image shown on the listing card (path under /public) */
  cover?: string;
  /** Headings for the side table of contents */
  sections?: PostSection[];
  /** Optional: mark as draft (still rendered, but labeled) */
  draft?: boolean;
}

export interface Post {
  meta: PostMeta;
  Component: ComponentType;
}

export const posts: Post[] = [
  { meta: onlyTheWordsLieMeta, Component: OnlyTheWordsLie },
  { meta: authorityDirectionMeta, Component: AuthorityDirection },
  { meta: deltaPromptingMeta, Component: DeltaPrompting },
];

export const getPost = (slug: string) => posts.find((p) => p.meta.slug === slug);
