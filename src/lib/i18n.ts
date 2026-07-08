import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "appLibrary": "App Library",
      "search": "Search apps...",
      "addApp": "Add App",
      "categories": "Categories",
      "all": "All",
      "settings": "Settings",
      "darkMode": "Dark Mode",
      "lightMode": "Light Mode",
      "exportCsv": "Export to CSV",
      "exportPdf": "Export to PDF",
      "donate": "Donate via PayPal",
      "lockApp": "Lock App",
      "enterPin": "Enter PIN",
      "unlock": "Unlock",
      "wrongPin": "Wrong PIN",
      "setPin": "Set up a 4-digit PIN",
      "confirm": "Confirm",
      "documentation": "Documentation & Roadmap",
      "addCategory": "Add Category",
      "edit": "Edit",
      "delete": "Delete",
      "save": "Save",
      "cancel": "Cancel",
      "appName": "App Name",
      "url": "URL",
      "category": "Category",
      "icon": "Icon (Lucide)",
      "size": "Widget Size",
      "docsText": "This application provides a fast, customizable dashboard for your favorite apps. \n\nFeatures:\n- Cross-platform sync via iCloud/Firebase\n- Dynamic widget sizes (1x1, 2x1, 2x2)\n- Third-party icons (Lucide)\n- CSV & PDF Export\n- Biometric/PIN Lock\n- Dark Mode\n\nRoadmap:\n- Q3: Push notifications & RSS feeds\n- Q4: Advanced workflow integrations & plugins"
    }
  },
  de: {
    translation: {
      "appLibrary": "App-Bibliothek",
      "search": "Apps suchen...",
      "addApp": "App hinzufügen",
      "categories": "Kategorien",
      "all": "Alle",
      "settings": "Einstellungen",
      "darkMode": "Dunkelmodus",
      "lightMode": "Hellmodus",
      "exportCsv": "Als CSV exportieren",
      "exportPdf": "Als PDF exportieren",
      "donate": "Über PayPal spenden",
      "lockApp": "App sperren",
      "enterPin": "PIN eingeben",
      "unlock": "Entsperren",
      "wrongPin": "Falsche PIN",
      "setPin": "4-stellige PIN einrichten",
      "confirm": "Bestätigen",
      "documentation": "Dokumentation & Roadmap",
      "addCategory": "Kategorie hinzufügen",
      "edit": "Bearbeiten",
      "delete": "Löschen",
      "save": "Speichern",
      "cancel": "Abbrechen",
      "appName": "App-Name",
      "url": "URL",
      "category": "Kategorie",
      "icon": "Icon (Lucide)",
      "size": "Widget-Größe",
      "docsText": "Diese Anwendung bietet ein schnelles, anpassbares Dashboard für Ihre Lieblings-Apps. \n\nFunktionen:\n- Plattformübergreifende Synchronisation via iCloud/Firebase\n- Dynamische Widget-Größen (1x1, 2x1, 2x2)\n- Drittanbieter-Icons (Lucide)\n- CSV- & PDF-Export\n- Biometrische/PIN-Sperre\n- Dunkelmodus\n\nRoadmap:\n- Q3: Push-Benachrichtigungen & RSS-Feeds\n- Q4: Erweiterte Workflow-Integrationen & Plugins"
    }
  },
  tr: {
    translation: {
      "appLibrary": "Uygulama Kütüphanesi",
      "search": "Uygulama ara...",
      "addApp": "Uygulama Ekle",
      "categories": "Kategoriler",
      "all": "Tümü",
      "settings": "Ayarlar",
      "darkMode": "Karanlık Mod",
      "lightMode": "Aydınlık Mod",
      "exportCsv": "CSV'ye Aktar",
      "exportPdf": "PDF'ye Aktar",
      "donate": "PayPal ile Bağış Yap",
      "lockApp": "Uygulamayı Kilitle",
      "enterPin": "PIN Girin",
      "unlock": "Kilidi Aç",
      "wrongPin": "Yanlış PIN",
      "setPin": "4 Haneli PIN Oluştur",
      "confirm": "Onayla",
      "documentation": "Dokümantasyon ve Yol Haritası",
      "addCategory": "Kategori Ekle",
      "edit": "Düzenle",
      "delete": "Sil",
      "save": "Kaydet",
      "cancel": "İptal",
      "appName": "Uygulama Adı",
      "url": "URL",
      "category": "Kategori",
      "icon": "İkon (Lucide)",
      "size": "Widget Boyutu",
      "docsText": "Bu uygulama favori uygulamalarınız için hızlı, özelleştirilebilir bir kontrol paneli sunar. \n\nÖzellikler:\n- iCloud/Firebase aracılığıyla çapraz platform senkronizasyonu\n- Dinamik widget boyutları (1x1, 2x1, 2x2)\n- Üçüncü taraf simgeleri (Lucide)\n- CSV ve PDF Dışa Aktarma\n- Biyometrik/PIN Kilidi\n- Karanlık Mod\n\nYol Haritası:\n- Ç3: Anlık bildirimler ve RSS akışları\n- Ç4: Gelişmiş iş akışı entegrasyonları ve eklentiler"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "de", // Default to DE as requested
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
