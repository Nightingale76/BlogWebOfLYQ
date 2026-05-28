import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-zinc-950">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16">
        <header className="grid gap-10 border-b border-zinc-200 pb-12 md:grid-cols-[1fr_220px] md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-teal-700">
              Personal Blog
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
              你好，我在这里写文章。
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600">
              这里会存放我的 Markdown 笔记、项目记录和一些长期想整理的想法。
            </p>
          </div>

          <Image
            className="h-44 w-44 rounded-full object-cover ring-1 ring-zinc-200 md:justify-self-end"
            src="/portrait.jpg"
            alt="Portrait"
            width={176}
            height={176}
            priority
          />
        </header>

        <section className="grid gap-8 md:grid-cols-[12rem_1fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-500">
              Latest
            </p>
            <Link className="mt-4 inline-block font-medium text-teal-700 hover:text-teal-900" href="/blog">
              查看全部文章
            </Link>
          </div>

          <div className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200">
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
          </div>
        </section>
      </div>
    </main>
  );
}
