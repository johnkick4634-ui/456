import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Moon, Sun, Download, Shield, ShieldOff, Heart, AlertTriangle, Trash2 } from 'lucide-react';
import { useAppStore } from '../store';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';
import { deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../lib/firebase";

export default function SettingsModal({ onClose }: { onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const { theme, setTheme, language, setLanguage, pin, setPin, apps, clearAllData, addApp, removeApp } = useAppStore();
  const [newPin, setNewPin] = useState(""); 
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };
  
  const exportCsv = () => {
    const csv = Papa.unparse(apps);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "apps_backup.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const exportPdf = () => {
    const doc = new jsPDF();
    doc.text("App Library Backup", 14, 15);
    const tableData = apps.map((app) => [
      app.name,
      app.url,
      app.categoryId,
      app.size,
    ]);
    autoTable(doc, {
      head: [["Name", "URL", "Category", "Size"]],
      body: tableData,
      startY: 20,
    });
    doc.save("apps_backup.pdf");
  };
  
  const togglePin = () => {
    if (pin) {
      setPin(null);
    } else if (newPin.length === 4) {
      setPin(newPin);
      setNewPin("");
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-2xl shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {t("settings")}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-8 overflow-y-auto max-h-[70vh]">
          {/* Appearance & Language */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Preferences
            </h3>
            <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {theme === "dark" ? t("darkMode") : t("lightMode")}
              </span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-gray-100"
              >
                {theme === "dark" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              {["de", "en", "tr"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang as "de" | "en" | "tr");
                    i18n.changeLanguage(lang);
                  }}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${language === lang ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          
          {/* Security */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Security
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  App Lock (PIN)
                </span>
                {pin ? (
                  <button
                    onClick={togglePin}
                    className="text-red-500 flex items-center space-x-1 text-sm font-medium"
                  >
                    <ShieldOff className="w-4 h-4" /> <span>Disable</span>
                  </button>
                ) : (
                  <button
                    onClick={togglePin}
                    disabled={newPin.length !== 4}
                    className="text-blue-500 disabled:opacity-50 flex items-center space-x-1 text-sm font-medium"
                  >
                    <Shield className="w-4 h-4" /> <span>Enable</span>
                  </button>
                )}
              </div>
              {!pin && (
                <input
                  type="password"
                  placeholder={t("setPin")}
                  maxLength={4}
                  value={newPin}
                  onChange={(e) =>
                    setNewPin(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )}
            </div>
          </div>
          
          {/* Export */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Data & Export
            </h3>
            <div className="flex space-x-3">
              <button
                onClick={exportCsv}
                className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 py-3 rounded-xl transition-colors font-medium"
              >
                <Download className="w-4 h-4" /> <span>CSV</span>
              </button>
              <button
                onClick={exportPdf}
                className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 py-3 rounded-xl transition-colors font-medium"
              >
                <Download className="w-4 h-4" /> <span>PDF</span>
              </button>
            </div>
          </div>
          
          {/* Integrations */}
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              {t("integrations", "Integrations")}
            </h3>
            <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100 block">
                  Wörterbuch
                </span>
                <span className="text-xs text-gray-500">{t("dictionaryApp", "Dictionary App")}</span>
              </div>
              <button
                onClick={() => {
                  if (apps.some(a => a.id === "ai-studio-app-1")) {
                    removeApp("ai-studio-app-1");
                  } else {
                    addApp({
                      id: "ai-studio-app-1",
                      name: "Wörterbuch",
                      url: "https://ai.studio/apps/0cf58871-6285-4432-9b04-a3b8a7c00b3d?fullscreenApplet=true",
                      categoryId: "1",
                      iconName: "Book",
                      size: "1x1",
                      createdAt: Date.now()
                    });
                  }
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  apps.some(a => a.id === "ai-studio-app-1")
                    ? "bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400"
                    : "bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400"
                }`}
              >
                {apps.some(a => a.id === "ai-studio-app-1") ? t("deactivate", "Deactivate") : t("activate", "Activate")}
              </button>
            </div>
          </div>
          
          {/* Danger Zone */}
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-medium text-red-500 uppercase tracking-wider">Danger Zone</h3>
            <button onClick={() => setShowDeleteConfirm(true)} className="w-full flex items-center justify-center space-x-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 py-3 rounded-xl transition-colors font-medium">
              <Trash2 className="w-4 h-4" /> <span>{t("deleteAllData")}</span>
            </button>
          </div>
          
          {/* Donation */}
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <a
              href="https://paypal.me/deniztatlici"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              <Heart className="w-5 h-5" />
              <span>{t("donate")} (deniztatlici@outlook.de)</span>
            </a>
          </div>
        </div>
      </div>
      
      {showDeleteConfirm && (
        <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-500 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t("deleteAllData")}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              {t("deleteAllDataConfirm")}
            </p>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 font-medium rounded-lg transition-colors"
              >
                {t("cancel")}
              </button>
              <button
                onClick={async () => {
                  const user = auth.currentUser;
                  if (user) {
                    try {
                      const docRef = doc(db, "users", user.uid);
                      await deleteDoc(docRef);
                    } catch (e) {
                      console.error("Failed to delete from Firebase", e);
                    }
                  }
                  clearAllData();
                  setShowDeleteConfirm(false);
                  onClose();
                }}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
              >
                {t("deleteAllData")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
