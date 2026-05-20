import { useState, useEffect } from "react";

// In-memory global state
let globalSettings = {
  isLiveMode: false,
  customApiKey: "",
  userName: "Guest User",
  userLocation: "Clifton",
  selectedLanguage: "english",
  isDarkMode: true
};

// List of active listeners
const listeners = new Set();

const updateListeners = () => {
  listeners.forEach(listener => listener({ ...globalSettings }));
};

export const settingsStore = {
  get: () => ({ ...globalSettings }),
  
  set: (newSettings) => {
    globalSettings = { ...globalSettings, ...newSettings };
    updateListeners();
    console.log("Global Settings Updated:", globalSettings);
  },
  
  subscribe: (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
};

/**
 * Custom React Hook to subscribe to settings anywhere in the app.
 * @returns {[typeof globalSettings, (updates: Partial<typeof globalSettings>) => void]}
 */
export const useSettings = () => {
  const [settings, setSettings] = useState({ ...globalSettings });

  useEffect(() => {
    return settingsStore.subscribe((newSettings) => {
      setSettings(newSettings);
    });
  }, []);

  const updateSettings = (updates) => {
    settingsStore.set(updates);
  };

  return [settings, updateSettings];
};
