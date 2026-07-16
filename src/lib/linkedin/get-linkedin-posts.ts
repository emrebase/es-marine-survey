import { linkedinPosts, type LinkedInPost } from "@/content/linkedin-posts";

export async function getLinkedInPosts(): Promise<readonly LinkedInPost[]> {
  // Current source is manually curated. Runtime LinkedIn scraping is intentionally not used;
  // this adapter can later be replaced by an approved CMS or official integration returning the
  // same LinkedInPost shape.
  return linkedinPosts;
}
