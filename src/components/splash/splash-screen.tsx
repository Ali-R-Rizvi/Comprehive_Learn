"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  BookOpen,
  BrainCircuit,
  Building2,
  GraduationCap,
  Library,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  markSplashSeen,
  shouldSkipSplash,
  splashBackground,
  splashTextColor,
  type SplashBorder,
  type SplashLogo,
  type SplashSettings,
} from "@/lib/splash-config";
import { hydrateSplashSettings, useSplashStore } from "@/lib/splash-store";

export const splashLogos: Record<SplashLogo, { label: string; icon: LucideIcon }> = {
  graduation: { label: "Graduation cap", icon: GraduationCap },
  book: { label: "Book", icon: BookOpen },
  sparkles: { label: "Sparkles", icon: Sparkles },
  library: { label: "Library", icon: Library },
  brain: { label: "Brain", icon: BrainCircuit },
  building: { label: "Building", icon: Building2 },
};

const EXIT_MS = 450;

type Phase = "pending" | "showing" | "leaving" | "done";

export function splashStyle(settings: SplashSettings) {
  return {
    background: splashBackground(settings.color, settings.background),
    color: splashTextColor(settings.color, settings.background),
    "--splash-duration": `${settings.duration}s`,
    // Glows use the brand colour on the soft background, white light elsewhere.
    "--splash-accent": settings.background === "soft" ? settings.color : "#ffffff",
  } as CSSProperties;
}

export function SplashBackdrop({ border }: { border: SplashBorder }) {
  return (
    <div className="splash-backdrop" aria-hidden="true">
      <span className="splash-orb splash-orb-a" />
      <span className="splash-orb splash-orb-b" />
      <span className="splash-grid" />
      {border !== "none" && (
        <span className="splash-border">
          {border === "corners" && (
            <>
              <i />
              <i />
              <i />
              <i />
            </>
          )}
        </span>
      )}
    </div>
  );
}

export function SplashContent({ settings }: { settings: SplashSettings }) {
  const Icon = splashLogos[settings.logo].icon;
  let step = 0;
  const item = (extra = "") => ({
    className: `splash-item ${extra}`,
    style: { "--i": step++ } as CSSProperties,
  });

  return (
    <div className={`splash-content splash-anim-${settings.animation}`}>
      <div {...item("splash-logo-wrap")}>
        <div className="splash-logo">
          {settings.logoImage ? (
            // Data URL from the user's upload; next/image adds nothing here.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.logoImage} alt="" />
          ) : (
            <Icon size={36} strokeWidth={1.9} />
          )}
        </div>
      </div>
      <h1 {...item("splash-title")}>{settings.title || " "}</h1>
      {settings.tagline && <p {...item("splash-tagline")}>{settings.tagline}</p>}
      {(settings.showProgress || settings.loadingText) && (
        <div {...item("splash-status")}>
          {settings.showProgress && (
            <div className="splash-progress">
              <span />
            </div>
          )}
          {settings.loadingText && (
            <span className="splash-loading-text">{settings.loadingText}</span>
          )}
        </div>
      )}
    </div>
  );
}

export function SplashScreen() {
  const settings = useSplashStore((state) => state.settings);
  const [phase, setPhase] = useState<Phase>("pending");
  const [run, setRun] = useState(0);

  useEffect(() => {
    // Strict Mode runs this effect twice; only the live run may decide, or the
    // first run marks the splash as seen and the second one skips it.
    let active = true;

    hydrateSplashSettings().then(() => {
      if (!active) return;
      const current = useSplashStore.getState().settings;
      if (shouldSkipSplash(current)) {
        setPhase("done");
      } else {
        markSplashSeen();
        setPhase("showing");
      }
    });

    const unsubscribe = useSplashStore.subscribe((state, previous) => {
      if (state.previewKey !== previous.previewKey) {
        setRun((value) => value + 1);
        setPhase("showing");
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (phase === "showing") {
      const timer = setTimeout(() => setPhase("leaving"), settings.duration * 1000);
      return () => clearTimeout(timer);
    }
    if (phase === "leaving") {
      const timer = setTimeout(() => setPhase("done"), EXIT_MS);
      return () => clearTimeout(timer);
    }
  }, [phase, run, settings.duration]);

  useEffect(() => {
    if (phase !== "showing") return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPhase("leaving");
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase]);

  if (phase === "done") return null;

  if (phase === "pending") {
    return <div className="splash splash-pending" aria-hidden="true" />;
  }

  return (
    <div
      key={run}
      className={`splash splash-${phase}`}
      style={splashStyle(settings)}
      role="status"
      aria-label={`${settings.title || "Application"} is loading`}
      onClick={() => setPhase("leaving")}
    >
      <SplashBackdrop border={settings.border} />
      <SplashContent settings={settings} />
      <span className="splash-skip">Click anywhere or press Esc to skip</span>
    </div>
  );
}
