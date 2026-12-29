export type DemoThemeId = "fine-dining" | "pure-veg" | "cafe";

export interface DemoThemePreset {
  id: DemoThemeId;
  label: string;
  subtitle: string;
  /** Automatically defaults the menu view to Vegetarian items when selected. */
  forceVegOnly?: boolean;
  swatches: {
    bg: string;
    surface: string;
    accent: string;
  };
}

/**
 * Single toggle to hide the floating demo theme switcher on production client sites.
 * Set `NEXT_PUBLIC_ENABLE_DEMO_SWITCHER=false` in `.env.local` to disable.
 */
export const ENABLE_DEMO_SWITCHER =
  process.env.NEXT_PUBLIC_ENABLE_DEMO_SWITCHER !== "false";

export const DEMO_THEME_STORAGE_KEY = "saffron-demo-theme";
export const DEMO_THEME_CHANGE_EVENT = "saffron-demo-theme-change";

export const demoThemes: DemoThemePreset[] = [
  {
    id: "fine-dining",
    label: "Fine Dining",
    subtitle: "Charcoal, cream & subtle gold",
    forceVegOnly: false,
    swatches: {
      bg: "#11100E",
      surface: "#181613",
      accent: "#C99A4E",
    },
  },
  {
    id: "pure-veg",
    label: "Pure-Veg Family",
    subtitle: "Forest green, ivory & amber",
    forceVegOnly: true,
    swatches: {
      bg: "#0E1A14",
      surface: "#14241C",
      accent: "#C8A458",
    },
  },
  {
    id: "cafe",
    label: "Café & Casual",
    subtitle: "Warm espresso, cream & terracotta",
    forceVegOnly: false,
    swatches: {
      bg: "#1B1410",
      surface: "#251C16",
      accent: "#C97852",
    },
  },
];

export function isValidDemoTheme(value: string | null): value is DemoThemeId {
  return demoThemes.some((preset) => preset.id === value);
}

export function getDemoThemeById(id: DemoThemeId): DemoThemePreset {
  return demoThemes.find((preset) => preset.id === id) ?? demoThemes[0];
}

export function getStoredDemoTheme(): DemoThemeId {
  if (typeof window === "undefined") return "fine-dining";
  try {
    const raw = window.localStorage.getItem(DEMO_THEME_STORAGE_KEY);
    return isValidDemoTheme(raw) ? raw : "fine-dining";
  } catch {
    return "fine-dining";
  }
}

export function applyDemoTheme(themeId: DemoThemeId, persist = true): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  if (themeId === "fine-dining") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", themeId);
  }

  if (persist) {
    try {
      window.localStorage.setItem(DEMO_THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }

  window.dispatchEvent(
    new CustomEvent<DemoThemePreset>(DEMO_THEME_CHANGE_EVENT, {
      detail: getDemoThemeById(themeId),
    })
  );
}
