import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "@/lib/queryClient";
import type { BibleVerse } from "@shared/schema";

const DAILY_VERSE_KEY = "candy-cane-daily-verse";
const NOTIFICATION_PERMISSION_KEY = "candy-cane-notification-permission";

interface DailyVerseState {
  verse: BibleVerse | null;
  date: string;
}

function getTodayKey(): string {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
}

export function useDailyVerse() {
  const [dailyVerse, setDailyVerse] = useState<BibleVerse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    try {
      return localStorage.getItem(NOTIFICATION_PERMISSION_KEY) === "granted";
    } catch {
      return false;
    }
  });

  const fetchDailyVerse = useCallback(async () => {
    const todayKey = getTodayKey();
    
    try {
      const savedState = localStorage.getItem(DAILY_VERSE_KEY);
      if (savedState) {
        const parsed: DailyVerseState = JSON.parse(savedState);
        if (parsed.date === todayKey && parsed.verse) {
          setDailyVerse(parsed.verse);
          return parsed.verse;
        }
      }
    } catch {
    }

    setIsLoading(true);
    try {
      const response = await apiRequest("GET", "/api/verse/random");
      const data = await response.json();
      const verse = data.verse as BibleVerse;
      
      const newState: DailyVerseState = {
        verse,
        date: todayKey,
      };
      localStorage.setItem(DAILY_VERSE_KEY, JSON.stringify(newState));
      setDailyVerse(verse);
      return verse;
    } catch {
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    if (!("Notification" in window)) {
      return false;
    }

    if (Notification.permission === "granted") {
      localStorage.setItem(NOTIFICATION_PERMISSION_KEY, "granted");
      setNotificationsEnabled(true);
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        localStorage.setItem(NOTIFICATION_PERMISSION_KEY, "granted");
        setNotificationsEnabled(true);
        return true;
      }
    }

    localStorage.setItem(NOTIFICATION_PERMISSION_KEY, "denied");
    setNotificationsEnabled(false);
    return false;
  }, []);

  const showDailyNotification = useCallback((verse: BibleVerse) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    new Notification("Daily Blessing", {
      body: `"${verse.text.slice(0, 100)}${verse.text.length > 100 ? "..." : ""}" - ${verse.reference}`,
      icon: "/favicon.ico",
      tag: "daily-verse",
    });
  }, []);

  useEffect(() => {
    fetchDailyVerse();
  }, [fetchDailyVerse]);

  return {
    dailyVerse,
    isLoading,
    fetchDailyVerse,
    notificationsEnabled,
    requestNotificationPermission,
    showDailyNotification,
  };
}
