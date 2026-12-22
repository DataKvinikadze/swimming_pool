import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language } from '../types/club';
import { t } from '../data/translations';
import { IMAGES, NEWS_ARTICLES } from '../data/clubData';
import { MediaImage } from '../components/MediaImage';

interface ArticleDetailPageProps {
  slug: string;
  lang: Language;
  onNavigate: (path: string) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  slug,
  lang,
  onNavigate,
}) => {
  const article =
    NEWS_ARTICLES.find((a) => a.slug === slug) || NEWS_ARTICLES[0];
  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="bg-white min-h-screen py-12 lg:py-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('/news')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B1B32] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'Back to News' : 'სიახლეებში დაბრუნება'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
          <span className="font-semibold text-[#0E8F9D]">
            {t(article.categoryLabel, lang)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {article.readTimeMinutes} {lang === 'en' ? 'min read' : 'წთ'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.author}</span>
        </div>

        <h1 className="mt-4 font-editorial text-3xl sm:text-5xl font-semibold text-[#0B1B32] leading-tight [text-wrap:balance]">
          {t(article.title, lang)}
        </h1>
        <p className="mt-4 text-lg text-[#475569] leading-relaxed">
          {t(article.excerpt, lang)}
        </p>

        <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden bg-[#EAF2F8]">
          <MediaImage
            src={article.image || IMAGES.heroPool}
            alt={t(article.title, lang)}
            className="w-full h-full object-cover"
            fallbackTitle={t(article.title, lang)}
          />
        </div>

        <div className="mt-10 space-y-6 text-base text-[#1C2430] leading-[1.75]">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{t(p, lang)}</p>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-[#0B1B32]/12">
          <h2 className="font-editorial text-2xl font-semibold text-[#0B1B32] mb-6">
            {lang === 'en' ? 'More Club News' : 'სხვა სიახლეები'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <div
                key={item.slug}
                className="bg-[#F7F9FB] border border-[#0B1B32]/10 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#0E8F9D] font-semibold">
                    {t(item.categoryLabel, lang)} · {item.date}
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#0B1B32]">
                    {t(item.title, lang)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/news/${item.slug}`)}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0B1B32] hover:text-[#0E8F9D] cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Read article' : 'წაკითხვა'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
