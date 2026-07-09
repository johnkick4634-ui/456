import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Rss, Plus, Trash2, ExternalLink, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store';

interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  source: string;
}

export default function RssModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { rssFeeds, addRssFeed, removeRssFeed } = useAppStore();
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<RssItem[]>([]);
  const [error, setError] = useState('');
  const [view, setView] = useState<'feed' | 'manage'>('feed');

  const fetchFeeds = async () => {
    if (rssFeeds.length === 0) {
      setItems([]);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const allItems: RssItem[] = [];
      
      for (const feed of rssFeeds) {
        try {
          const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`);
          const data = await response.json();
          
          if (data.status === 'ok') {
            const feedItems = data.items.map((item: any) => ({
              title: item.title,
              link: item.link,
              pubDate: item.pubDate,
              description: item.description,
              source: feed.name || data.feed.title
            }));
            allItems.push(...feedItems);
          }
        } catch (e) {
          console.error(`Failed to fetch feed: ${feed.url}`, e);
        }
      }
      
      allItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
      setItems(allItems);
    } catch (err) {
      setError('Failed to load some feeds. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === 'feed') {
      fetchFeeds();
    }
  }, [rssFeeds, view]);

  const handleAddFeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;
    
    addRssFeed({
      id: Date.now().toString(),
      name: newName.trim() || newUrl.trim(),
      url: newUrl.trim(),
      createdAt: Date.now()
    });
    
    setNewUrl('');
    setNewName('');
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat(undefined, { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (e) {
      return dateString;
    }
  };

  const createMarkup = (html: string) => {
    return { __html: html };
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Rss className="w-5 h-5 text-orange-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t("rssFeeds", "RSS Feeds")}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 dark:bg-gray-900 rounded-lg p-1">
              <button
                onClick={() => setView('feed')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'feed'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {t("latestNews", "Latest")}
              </button>
              <button
                onClick={() => setView('manage')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'manage'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {t("manageFeeds", "Manage")}
              </button>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4">
          {view === 'feed' ? (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-500 dark:text-gray-400">
                  {rssFeeds.length === 0 ? t("noFeedsYet", "No RSS feeds added yet.") : t("latestArticles", "Latest articles from your feeds")}
                </p>
                {rssFeeds.length > 0 && (
                  <button 
                    onClick={fetchFeeds}
                    disabled={loading}
                    className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    <span>{t("refresh", "Refresh")}</span>
                  </button>
                )}
              </div>

              {loading && items.length === 0 ? (
                <div className="flex justify-center py-12">
                  <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
                </div>
              ) : items.length > 0 ? (
                items.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-medium text-orange-500 bg-orange-50 dark:bg-orange-500/10 px-2 py-1 rounded-md">
                        {item.source}
                      </span>
                      <span className="text-xs text-gray-500">{formatDate(item.pubDate)}</span>
                    </div>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="block group">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                    </a>
                    <div 
                      className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 prose dark:prose-invert max-w-none"
                      dangerouslySetInnerHTML={createMarkup(item.description)}
                    />
                    <div className="mt-4 flex justify-end">
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700"
                      >
                        <span>{t("readMore", "Read more")}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))
              ) : rssFeeds.length > 0 && !loading ? (
                <div className="text-center py-12 text-gray-500">
                  No articles found.
                </div>
              ) : null}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t("addNewFeed", "Add New Feed")}
                </h3>
                <form onSubmit={handleAddFeed} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t("feedUrl", "RSS Feed URL")}
                    </label>
                    <input
                      type="url"
                      required
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://example.com/feed.xml"
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t("feedName", "Feed Name (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="My Awesome Tech Blog"
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    <span>{t("addFeed", "Add Feed")}</span>
                  </button>
                </form>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t("yourFeeds", "Your Subscribed Feeds")}
                </h3>
                {rssFeeds.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-6">
                    {t("noFeedsSubscribed", "You haven't subscribed to any feeds yet.")}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {rssFeeds.map(feed => (
                      <div key={feed.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="overflow-hidden">
                          <h4 className="font-medium text-gray-900 dark:text-white truncate">{feed.name}</h4>
                          <p className="text-xs text-gray-500 truncate">{feed.url}</p>
                        </div>
                        <button
                          onClick={() => removeRssFeed(feed.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                          title="Remove Feed"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
