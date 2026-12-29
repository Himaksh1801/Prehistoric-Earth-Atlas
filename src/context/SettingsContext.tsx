import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type MotionMode = 'standard' | 'smooth' | 'reduced';
export type InfoPanelStyle = 'side-panel' | 'floating-card' | 'separate-page';
export type UnitSystem = 'metric' | 'imperial';

export interface AppSettings {
  highContrast: boolean;
  motionMode: MotionMode;
  infoPanelStyle: InfoPanelStyle;
  unitSystem: UnitSystem;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  highContrast: false,
  motionMode: 'standard',
  infoPanelStyle: 'separate-page',
  unitSystem: 'metric',
};

const STORAGE_KEY = 'prehistoric_earth_atlas_settings_v1';

interface SettingsContextType {
  settings: AppSettings;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType>({
  settings: DEFAULT_APP_SETTINGS,
  updateSetting: () => {},
  resetSettings: () => {},
});

function loadInitialSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      highContrast:
        typeof parsed.highContrast === 'boolean'
          ? parsed.highContrast
          : DEFAULT_APP_SETTINGS.highContrast,
      motionMode:
        parsed.motionMode === 'standard' ||
        parsed.motionMode === 'smooth' ||
        parsed.motionMode === 'reduced'
          ? parsed.motionMode
          : DEFAULT_APP_SETTINGS.motionMode,
      infoPanelStyle:
        parsed.infoPanelStyle === 'side-panel' ||
        parsed.infoPanelStyle === 'floating-card' ||
        parsed.infoPanelStyle === 'separate-page'
          ? parsed.infoPanelStyle
          : DEFAULT_APP_SETTINGS.infoPanelStyle,
      unitSystem:
        parsed.unitSystem === 'metric' || parsed.unitSystem === 'imperial'
          ? parsed.unitSystem
          : DEFAULT_APP_SETTINGS.unitSystem,
    };
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(loadInitialSettings);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    if (settings.motionMode === 'reduced') {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const updateSetting = useCallback(
    <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      setSettings((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_APP_SETTINGS);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
