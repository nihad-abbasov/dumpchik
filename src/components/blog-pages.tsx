"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BLOG_POSTS, getPost } from "@/lib/blog";
import { usePreferences } from "@/lib/preferences";

export function BlogIndex() {
  const { dictionary, lang } = usePreferences();
  const page = dictionary.blogPage;

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">{page.eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {page.title}
          </h1>
          <p className="mt-4 text-lg text-muted">{page.body}</p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="block py-6">
                  <time className="text-xs font-semibold tracking-[0.16em] text-coral-deep uppercase" dateTime={post.date}>
                    {post.date}
                  </time>
                  <h2 className="mt-2 font-display text-3xl italic">{post.title[lang]}</h2>
                  <p className="mt-2 text-muted">{post.description[lang]}</p>
                  <span className="mt-3 inline-block text-sm font-semibold">{page.read}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function BlogArticle({ slug }: { slug: string }) {
  const { dictionary, lang } = usePreferences();
  const post = getPost(slug);
  if (!post) return null;

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <article className="mx-auto max-w-3xl">
          <Link href="/blog" className="text-xs font-semibold tracking-[0.18em] text-coral-deep uppercase">
            {dictionary.blogPage.eyebrow}
          </Link>
          <time className="mt-4 block text-xs font-semibold tracking-[0.16em] text-muted uppercase" dateTime={post.date}>
            {post.date}
          </time>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
            {post.title[lang]}
          </h1>
          {post.paragraphs[lang].map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
