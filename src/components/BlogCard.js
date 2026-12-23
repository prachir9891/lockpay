import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

export default function BlogCard({ post }) {
  return (
    <Tilt3DCard className="flex flex-col justify-between overflow-hidden">
      <div>
        <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-[#060B18]">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 backdrop-blur-md border border-indigo-400/30 px-3 py-1 text-[11px] font-semibold text-indigo-300">
            {post.category}
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-indigo-400" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-indigo-400" />
              {post.date}
            </span>
          </div>

          <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {post.title}
          </h3>
          <p className="mt-2.5 text-sm text-slate-300 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <User className="h-3.5 w-3.5 text-indigo-400" />
          {post.author}
        </span>

        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-white transition-colors"
        >
          Read Article
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Tilt3DCard>
  );
}
