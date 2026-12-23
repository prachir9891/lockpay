import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import BlogCard from '../../../components/BlogCard';
import { BLOG_POSTS } from '../../../data/platformData';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="relative overflow-x-clip py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="rounded-3xl glass-panel p-8 sm:p-12 space-y-5">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Article Not Found
            </h1>
            <p className="text-sm text-slate-300">
              We couldn’t find that guide. Browse all our partner playbooks in LockPay Insights.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-bold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Browse All Articles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="relative overflow-x-clip py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Articles
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-indigo-500/15 border border-indigo-400/25 px-3.5 py-1 text-xs font-semibold text-indigo-300">
              {post.category}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
                <User className="h-3.5 w-3.5 text-indigo-400" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-indigo-400" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#060B18]">
            <img src={post.image} alt={post.title} className="w-full max-h-[380px] object-cover" />
          </div>

          {post.takeaways && (
            <div className="rounded-2xl glass-panel p-6 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Key Takeaways
              </p>
              <ul className="space-y-2">
                {post.takeaways.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-5 text-base text-slate-300 leading-relaxed">
            {post.content.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </motion.article>

        <div className="pt-10 border-t border-white/10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">More From LockPay Insights</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
