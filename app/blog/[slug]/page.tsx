import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, renderMarkdown } from "@/lib/posts";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;

  try {
    const post = await getPost(slug);
    return {
      title: post.title,
      description: post.description,
    };
  } catch {
    return {
      title: "Post not found",
    };
  }
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  let post;

  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  const html = renderMarkdown(post.content);

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-zinc-950">
      <article className="mx-auto w-full max-w-3xl">
        <Link className="text-sm font-medium text-teal-700 hover:text-teal-900" href="/blog">
          Back to blog
        </Link>

        <header className="mt-10 border-b border-zinc-200 pb-8">
          <time className="text-sm text-zinc-500">{post.date}</time>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600">{post.description}</p>
        </header>

        <div
          className="blog-content mt-10"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </main>
  );
}
