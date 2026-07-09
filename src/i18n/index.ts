import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_title": "RSS Reader",
      "add_feed": "Add Feed",
      "feed_url_placeholder": "https://example.com/rss",
      "my_feeds": "My Feeds",
      "latest_articles": "Latest Articles",
      "roadmap": "Roadmap",
      "roadmap_desc": "Active support helps me continue updating this app.",
      "donate": "Donate via PayPal",
      "loading": "Loading...",
      "error_fetching": "Error fetching feed",
      "no_articles": "No articles found",
      "settings": "Settings",
      "language": "Language",
      "remove": "Remove",
      "donate_message": "If you enjoy this app and want to support active development, consider buying me a coffee! Your support is greatly appreciated."
    }
  },
  de: {
    translation: {
      "app_title": "RSS Reader",
      "add_feed": "Feed hinzufügen",
      "feed_url_placeholder": "https://beispiel.de/rss",
      "my_feeds": "Meine Feeds",
      "latest_articles": "Neueste Artikel",
      "roadmap": "Roadmap",
      "roadmap_desc": "Aktiver Support hilft mir weiter die App zu aktualisieren.",
      "donate": "Spenden via PayPal",
      "loading": "Wird geladen...",
      "error_fetching": "Fehler beim Abrufen des Feeds",
      "no_articles": "Keine Artikel gefunden",
      "settings": "Einstellungen",
      "language": "Sprache",
      "remove": "Entfernen",
      "donate_message": "Wenn dir diese App gefällt und du die aktive Entwicklung unterstützen möchtest, spendiere mir gerne einen Kaffee! Deine Unterstützung wird sehr geschätzt."
    }
  },
  tr: {
    translation: {
      "app_title": "RSS Okuyucu",
      "add_feed": "Feed Ekle",
      "feed_url_placeholder": "https://ornek.com/rss",
      "my_feeds": "Feed'lerim",
      "latest_articles": "Son Makaleler",
      "roadmap": "Yol Haritası",
      "roadmap_desc": "Aktif destek, bu uygulamayı güncellemeye devam etmeme yardımcı oluyor.",
      "donate": "PayPal ile Bağış Yap",
      "loading": "Yükleniyor...",
      "error_fetching": "Feed alınırken hata oluştu",
      "no_articles": "Makale bulunamadı",
      "settings": "Ayarlar",
      "language": "Dil",
      "remove": "Kaldır",
      "donate_message": "Bu uygulamayı beğendiyseniz ve aktif geliştirmeyi desteklemek istiyorsanız, bana bir kahve ısmarlamayı düşünebilirsiniz! Desteğiniz için çok teşekkür ederim."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "de", // default to German as requested by the prompt context
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
