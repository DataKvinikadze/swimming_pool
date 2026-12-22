import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, NewsCategory } from '../types/club';
import { t } from '../data/translations';
import { IMAGES, NEWS_ARTICLES } from '../data/clubData';
import { MediaImage } from '../components/MediaImage';

interface NewsPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ lang, onNavigate }) => {
  const [category, setCategory] = useState<NewsCategory>('all');

  const categories: { key: NewsCategory; label: { en: string; ka: string } }[] = [
    { key: 'all', label: { en: 'All Stories', ka: 'ყველა სიახლე' } },
    { key: 'updates', label: { en: 'Club Updates', ka: 'კლუბის სიახლეები' } },
    { key: 'wellness', label: { en: 'Wellness', ka: 'ველნესი' } },
    { key: 'training', label: { en: 'Academy & Training', ka: 'აკადემია' } },
    { key: 'events', label: { en: 'Schedules', ka: 'განრიგი' } },
  ];

  const filtered =
    category === 'all'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="bg-[#F7F9FB] min-h-screen">
      <section className="bg-[#0B1B32] text-white py-14 lg:py-18">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5EEAD4] mb-2">
            {lang === 'en' ? 'Club Journal' : 'კლუბის ჟურნალი'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            {lang === 'en' ? 'News, training & seasonal notes' : 'სიახლეები და სტატიები'}
          </h1>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#0B1B32]/10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                category === cat.key
                  ? 'bg-[#0B1B32] text-white'
                  : 'bg-white border border-[#0B1B32]/12 text-[#334155] hover:border-[#0B1B32]/35'
              }`}
            >
              {t(cat.label, lang)}
            </button>
          ))}
        </div>

        {/* Featured Story */}
        {featured && (
          <article className="mt-8 bg-white border border-[#0B1B32]/12 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#EAF2F8]">
              <MediaImage
                src={featured.image || IMAGES.heroPool}
                alt={t(featured.title, lang)}
                className="w-full h-full object-cover"
                fallbackTitle={t(featured.title, lang)}
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0E8F9D]">
                    {t(featured.categoryLabel, lang)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {featured.readTimeMinutes} {lang === 'en' ? 'min read' : 'წთ'}
                  </span>
                </div>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B32] leading-tight">
                  {t(featured.title, lang)}
                </h2>
                <p className="mt-4 text-[15px] text-[#475569] leading-relaxed">
                  {t(featured.excerpt, lang)}
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-[#0B1B32]/8 flex items-center justify-between">
                <span className="text-xs text-[#64748B]">{featured.author}</span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/news/${featured.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B32] hover:text-[#0E8F9D] cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Read full story' : 'სრულად წაკითხვა'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Article Grid */}
        {rest.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-7">
            {rest.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#0B1B32]/12 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#EAF2F8] overflow-hidden">
                    <MediaImage
                      src={article.image || IMAGES.relaxationTerrace}
                      alt={t(article.title, lang)}
                      className="w-full h-full object-cover"
                      fallbackTitle={t(article.title, lang)}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0E8F9D]">
                        {t(article.categoryLabel, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-[#0B1B32] leading-snug">
                      {t(article.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {t(article.excerpt, lang)}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#0B1B32]/8 flex items-center justify-between">
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {article.readTimeMinutes} {lang === 'en' ? 'min read' : 'წთ'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/news/${article.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B1B32] hover:text-[#0E8F9D] cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Read' : 'წაკითხვა'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
