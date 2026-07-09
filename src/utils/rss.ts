export interface RSSArticle {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnail: string;
}

export interface RSSFeedData {
  title: string;
  description: string;
  link: string;
  items: RSSArticle[];
}

export async function fetchRSSFeed(url: string): Promise<RSSFeedData> {
  const apiEndpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`;
  const response = await fetch(apiEndpoint);
  if (!response.ok) {
    throw new Error('Failed to fetch RSS feed');
  }
  const data = await response.json();
  if (data.status !== 'ok') {
    throw new Error('Failed to parse RSS feed');
  }
  
  return {
    title: data.feed.title,
    description: data.feed.description,
    link: data.feed.link,
    items: data.items.map((item: any) => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      description: item.description,
      thumbnail: item.thumbnail
    }))
  };
}
