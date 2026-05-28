import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog",
  description: "All blog posts",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-zinc-950">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link className="text-sm font-medium text-teal-700 hover:text-teal-900" href="/">
            Back home
          </Link>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-500">
              Archive
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">所有文章</h1>
          </div>
        </header>

        <section className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200">
          {posts.map((post) => (
            <Link
              className="group grid gap-2 py-6 transition-colors hover:bg-white sm:grid-cols-[9rem_1fr]"
              href={`/blog/${post.slug}`}
              key={post.slug}
            >
              <time className="text-sm text-zinc-500">{post.date}</time>
              <div>
                <h2 className="text-xl font-semibold group-hover:text-teal-700">
                  {post.title}
                </h2>
                <p className="mt-2 leading-7 text-zinc-600">{post.description}</p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
