import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { JournalArticle } from '../types/store';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E36]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[#182B49]/20 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#182B49]/12 px-6 py-4">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6B5E]">
            {article.tag} · {article.readMinutes} phút đọc
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bài viết"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#182B49]/15 text-[#182B49] hover:bg-[#F5F7F6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <article className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="text-xs text-[#6B7A8F]">{article.publishedDate}</div>
          <h2
            id="article-modal-title"
            className="mt-2 font-display text-3xl font-semibold leading-tight text-[#142238] sm:text-4xl"
          >
            {article.title}
          </h2>

          <div className="mt-6 aspect-[16/9] overflow-hidden rounded-md border border-[#182B49]/12 bg-[#E8ECEA]">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#344459]">
            {article.paragraphs.map((para, index) => (
              <p key={index} className={index === 0 ? 'editorial-dropcap' : undefined}>
                {para}
              </p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
