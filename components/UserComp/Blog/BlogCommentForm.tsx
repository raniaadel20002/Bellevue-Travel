"use client";

import { useState } from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function BlogCommentForm() {
  const { dictionary } = useLocale();
  const detailDict = dictionary.blog.detail as unknown as Record<string, string>;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      toast.error(detailDict.commentError || "Please fill in all required fields.");
      return;
    }

    setSubmitted(true);
    toast.success(
      detailDict.commentSuccess || "Thank you! Your comment has been received."
    );
    setFullName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="comment-form"
      className="scroll-mt-28 bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 shadow-[0px_4px_24px_rgba(16,28,73,0.05)] border border-slate-100"
    >
      <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#101C49] tracking-tight mb-1.5">
        {detailDict.commentHeading || "Leave a Comment or Question"}
      </h2>
      <p className="font-sans text-xs sm:text-sm text-[#5B6580] mb-6">
        {detailDict.commentSubtitle ||
          "Planning a visit or have a question about this guide? Share your thoughts below."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="commentFullName"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {detailDict.commentFullName || "Full name"} *
            </label>
            <input
              id="commentFullName"
              type="text"
              required
              placeholder={detailDict.commentFullNamePlaceholder || "e.g. Clara Hoffmann"}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="commentEmail"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {detailDict.commentEmail || "Email address"} *
            </label>
            <input
              id="commentEmail"
              type="email"
              required
              placeholder={detailDict.commentEmailPlaceholder || "clara@example.com"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="commentMessage"
            className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
          >
            {detailDict.commentMessage || "Message / comment"} *
          </label>
          <textarea
            id="commentMessage"
            rows={4}
            required
            placeholder={
              detailDict.commentMessagePlaceholder ||
              "Write your comment or question..."
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all resize-none"
          />
        </div>

        <div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#1A3399] hover:bg-[#101C49] text-white font-sans font-semibold text-xs sm:text-sm px-7 py-3 rounded-full transition-colors duration-200 cursor-pointer shadow-xs"
          >
            {submitted ? (
              <>
                <FiCheck className="w-4 h-4 text-emerald-400" />
                <span>{detailDict.commentSent || "Comment Sent"}</span>
              </>
            ) : (
              <>
                <span>{detailDict.postComment || "Post Comment"}</span>
                <FiArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
