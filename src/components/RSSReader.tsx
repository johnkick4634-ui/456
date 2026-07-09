import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { fetchRSSFeed, type RSSArticle } from '../utils/rss';
import { Plus, Trash2, Rss, ExternalLink } from 'lucide-react';

export function RSSReader() {
  const { t } = useTranslation();
  const { feeds, addFeed, removeFeed } = useAppStore();
  const [newUrl, setNewUrl] = useState('');
  const [articles, setArticles] = useState<RSSArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadArticles() {
      if (feeds.length === 0) {
        setArticles([]);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const allArticles: RSSArticle[] = [];
        for (const feed of feeds) {
          try {
            const data = await fetchRSSFeed(feed.url);
            allArticles.push(...data.items);
          } catch (e) {
            console.error("Failed to load feed", feed.url);
          }
        }
        // Sort by pubDate descending
        allArticles.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
        setArticles(allArticles);
      } catch (err) {
        setError(t('error_fetching'));
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, [feeds, t]);

  const handleAddFeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUrl.trim()) {
      addFeed({ id: Date.now().toString(), url: newUrl.trim() });
      setNewUrl('');
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
          <Rss className="w-5 h-5 text-indigo-500" />
          {t('my_feeds')}
        </h2>
        
        <form onSubmit={handleAddFeed} className="flex gap-2 mb-6">
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder={t('feed_url_placeholder')}
            className="flex-1 px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-zinc-100"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">{t('add_feed')}</span>
          </button>
        </form>

        {feeds.length > 0 && (
          <div className="space-y-2">
            {feeds.map((feed) => (
              <div key={feed.id} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg group">
                <span className="text-zinc-600 dark:text-zinc-300 truncate mr-4">{feed.url}</span>
                <button
                  onClick={() => removeFeed(feed.id)}
                  className="text-zinc-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  title={t('remove')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-xl font-semibold mb-6 text-zinc-900 dark:text-zinc-100">
          {t('latest_articles')}
        </h2>
        
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
        ) : error ? (
          <div className="text-red-500 text-center py-8">{error}</div>
        ) : articles.length === 0 ? (
          <div className="text-zinc-500 text-center py-8">{t('no_articles')}</div>
        ) : (
          <div className="space-y-6">
            {articles.slice(0, 50).map((article, index) => (
              <article key={index} className="group">
                <a href={article.link} target="_blank" rel="noopener noreferrer" className="block">
                  <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-start gap-2">
                    <span>{article.title}</span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 mt-1 flex-shrink-0" />
                  </h3>
                  <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {new Date(article.pubDate).toLocaleDateString()}
                  </div>
                  {article.description && (
                    <div 
                      className="mt-2 text-zinc-600 dark:text-zinc-300 text-sm line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: article.description }}
                    />
                  )}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
