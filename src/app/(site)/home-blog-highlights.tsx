import { PostGrid } from "@/components/content/post-card";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { getPosts } from "@/lib/data/content";

/** The three newest guides from the blog. */
export function HomeBlogHighlights() {
  const posts = getPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <Section aria-labelledby="guides-title">
      <Container>
        <SectionHeader
          id="guides-title"
          eyebrow="Guides"
          title="Before you set off"
          action={
            <ButtonLink href="/blog" variant="secondary" size="sm">
              All guides
            </ButtonLink>
          }
        />
        <PostGrid posts={posts} headingLevel="h3" />
      </Container>
    </Section>
  );
}
