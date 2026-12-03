export const SPLASH_STORAGE_KEY = "comprehensive.splash";
export const SPLASH_SEEN_KEY = "comprehensive.splash.seen";

export type SplashLogo =
  | "graduation"
  | "book"
  | "sparkles"
  | "library"
  | "brain"
  | "building";
export type SplashBackground = "solid" | "gradient" | "soft";
export type SplashAnimation = "fade" | "zoom" | "rise";
export type SplashBorder = "none" | "simple" | "corners";
export type SplashFrequency = "always" | "session";

export type SplashSettings = {
  enabled: boolean;
  title: string;
  tagline: string;
  loadingText: string;
  logo: SplashLogo;
  logoImage: string | null;
  color: string;
  background: SplashBackground;
  border: SplashBorder;
  animation: SplashAnimation;
  duration: number;
  showProgress: boolean;
  frequency: SplashFrequency;
};

export const defaultSplashSettings: SplashSettings = {
  enabled: true,
  title: "comprehensive",
  tagline: "Learning intelligence",
  loadingText: "Preparing your workspace",
  logo: "graduation",
  logoImage: null,
  color: "#159b72",
  background: "gradient",
  border: "corners",
  animation: "zoom",
  duration: 3,
  showProgress: true,
  frequency: "session",
};

export const splashColors = [
  { name: "Violet", value: "#6558dc" },
  { name: "Blue", value: "#2f6fde" },
  { name: "Teal", value: "#0f9488" },
  { name: "Green", value: "#159b72" },
  { name: "Amber", value: "#d48b25" },
  { name: "Rose", value: "#d65b68" },
  { name: "Slate", value: "#334155" },
  { name: "Black", value: "#111827" },
];

// Kept self-contained: its source is inlined into the boot script below.
export function splashBackground(color: string, background: SplashBackground) {
  if (background === "solid") return color;
  if (background === "soft") return `color-mix(in oklab, ${color} 10%, white)`;
  return `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color}, black 40%))`;
}

export function splashTextColor(color: string, background: SplashBackground) {
  if (background === "soft") return "#182033";

  const hex = color.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.6 ? "#182033" : "#ffffff";
}

export function shouldSkipSplash(settings: SplashSettings) {
  if (!settings.enabled) return true;
  if (settings.frequency !== "session") return false;

  try {
    return sessionStorage.getItem(SPLASH_SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

export function markSplashSeen() {
  try {
    sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
  } catch {
    // Storage unavailable: the splash simply shows again next time.
  }
}

// Runs before first paint so a disabled or already-seen splash never flashes,
// and the placeholder overlay already has the user's background.
export const splashBootScript = `(function(){try{
var d=document.documentElement;
var raw=localStorage.getItem(${JSON.stringify(SPLASH_STORAGE_KEY)});
var saved=raw?JSON.parse(raw).state.settings:{};
var s=Object.assign(${JSON.stringify(defaultSplashSettings)},saved);
if(!s.enabled||(s.frequency==="session"&&sessionStorage.getItem(${JSON.stringify(SPLASH_SEEN_KEY)})!==null)){d.dataset.splash="skip";return;}
d.style.setProperty("--splash-bg",(${splashBackground.toString()})(s.color,s.background));
}catch(e){}})();`;
