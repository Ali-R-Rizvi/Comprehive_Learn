"use client";

import { useRef, useState, type ReactNode } from "react";
import { ImagePlus, Play, RotateCcw, Trash2 } from "lucide-react";
import {
  SplashBackdrop,
  SplashContent,
  splashLogos,
  splashStyle,
} from "@/components/splash/splash-screen";
import {
  splashColors,
  type SplashAnimation,
  type SplashBackground,
  type SplashBorder,
  type SplashFrequency,
  type SplashLogo,
} from "@/lib/splash-config";
import { useSplashStore } from "@/lib/splash-store";

const MAX_LOGO_SIZE = 256;

const backgroundOptions: { value: SplashBackground; label: string }[] = [
  { value: "gradient", label: "Gradient" },
  { value: "solid", label: "Solid" },
  { value: "soft", label: "Soft" },
];

const borderOptions: { value: SplashBorder; label: string }[] = [
  { value: "corners", label: "Corners" },
  { value: "simple", label: "Simple" },
  { value: "none", label: "None" },
];

const animationOptions: { value: SplashAnimation; label: string }[] = [
  { value: "zoom", label: "Zoom" },
  { value: "fade", label: "Fade" },
  { value: "rise", label: "Rise" },
];

const frequencyOptions: { value: SplashFrequency; label: string }[] = [
  { value: "session", label: "Once per visit" },
  { value: "always", label: "Every time" },
];

// Shrinks uploads so they fit comfortably in browser storage.
async function readLogo(file: File) {
  const url = URL.createObjectURL(file);

  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const width = image.naturalWidth || MAX_LOGO_SIZE;
    const height = image.naturalHeight || MAX_LOGO_SIZE;
    const scale = Math.min(1, MAX_LOGO_SIZE / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function CustomizationPage() {
  return (
    <div className="settings-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">ADMINISTRATION / CUSTOMIZATION</div>
          <h1>Customization</h1>
          <p>Make the platform look and feel like yours. Changes save automatically.</p>
        </div>
      </div>

      <SplashSettingsSection />
    </div>
  );
}

function SplashSettingsSection() {
  const settings = useSplashStore((state) => state.settings);
  const hydrated = useSplashStore((state) => state.hydrated);
  const update = useSplashStore((state) => state.update);
  const reset = useSplashStore((state) => state.reset);
  const preview = useSplashStore((state) => state.preview);
  const fileInput = useRef<HTMLInputElement>(null);
  const [logoError, setLogoError] = useState("");

  const isPresetColor = splashColors.some((color) => color.value === settings.color);

  async function onLogoSelected(file: File | undefined) {
    if (!file) return;
    setLogoError("");

    try {
      update({ logoImage: await readLogo(file) });
    } catch {
      setLogoError("That file couldn't be used as a logo. Try a PNG, JPG or SVG image.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  if (!hydrated) {
    return <section className="panel settings-section settings-loading" />;
  }

  return (
    <section className="panel settings-section">
      <div className="panel-heading settings-section-heading">
        <div>
          <h2>Splash screen</h2>
          <p>The welcome screen people see while the platform opens.</p>
        </div>
        <Toggle
          label="Show splash screen"
          checked={settings.enabled}
          onChange={(enabled) => update({ enabled })}
        />
      </div>

      <div className="settings-layout">
        <fieldset className="settings-form" disabled={!settings.enabled}>
          <Field label="Title" htmlFor="splash-title">
            <input
              id="splash-title"
              className="settings-input"
              maxLength={40}
              value={settings.title}
              placeholder="Your platform name"
              onChange={(event) => update({ title: event.target.value })}
            />
          </Field>

          <Field label="Tagline" htmlFor="splash-tagline" hint="Optional. Leave empty to hide it.">
            <input
              id="splash-tagline"
              className="settings-input"
              maxLength={60}
              value={settings.tagline}
              placeholder="A short line under the title"
              onChange={(event) => update({ tagline: event.target.value })}
            />
          </Field>

          <Field
            label="Loading message"
            htmlFor="splash-loading-text"
            hint="Shown under the loading bar. Leave empty to hide it."
          >
            <input
              id="splash-loading-text"
              className="settings-input"
              maxLength={50}
              value={settings.loadingText}
              placeholder="e.g. Preparing your workspace"
              onChange={(event) => update({ loadingText: event.target.value })}
            />
          </Field>

          <Field label="Logo" hint="Pick an icon or upload your own image.">
            <div className="logo-options">
              {(Object.keys(splashLogos) as SplashLogo[]).map((key) => {
                const { label, icon: Icon } = splashLogos[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className="logo-option"
                    title={label}
                    aria-label={label}
                    aria-pressed={!settings.logoImage && settings.logo === key}
                    onClick={() => update({ logo: key, logoImage: null })}
                  >
                    <Icon size={20} />
                  </button>
                );
              })}

              {settings.logoImage && (
                <button
                  type="button"
                  className="logo-option"
                  title="Your uploaded logo"
                  aria-label="Your uploaded logo"
                  aria-pressed
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.logoImage} alt="" />
                </button>
              )}
            </div>

            <div className="settings-inline-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => fileInput.current?.click()}
              >
                <ImagePlus size={15} />
                {settings.logoImage ? "Replace image" : "Upload image"}
              </button>
              {settings.logoImage && (
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => update({ logoImage: null })}
                >
                  <Trash2 size={15} />
                  Remove image
                </button>
              )}
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                hidden
                onChange={(event) => onLogoSelected(event.target.files?.[0])}
              />
            </div>
            {logoError && <p className="settings-error">{logoError}</p>}
          </Field>

          <Field label="Colour">
            <div className="swatches">
              {splashColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className="swatch"
                  title={color.name}
                  aria-label={color.name}
                  aria-pressed={settings.color === color.value}
                  style={{ background: color.value }}
                  onClick={() => update({ color: color.value })}
                />
              ))}
              <label
                className="swatch swatch-custom"
                title="Choose any colour"
                data-active={!isPresetColor}
              >
                <input
                  type="color"
                  aria-label="Choose any colour"
                  value={settings.color}
                  onChange={(event) => update({ color: event.target.value })}
                />
              </label>
            </div>
          </Field>

          <Field label="Background style">
            <Segmented
              label="Background style"
              options={backgroundOptions}
              value={settings.background}
              onChange={(background) => update({ background })}
            />
          </Field>

          <Field label="Border" hint="A frame around the edge of the screen.">
            <Segmented
              label="Border"
              options={borderOptions}
              value={settings.border}
              onChange={(border) => update({ border })}
            />
          </Field>

          <Field label="Animation">
            <Segmented
              label="Animation"
              options={animationOptions}
              value={settings.animation}
              onChange={(animation) => update({ animation })}
            />
          </Field>

          <Field
            label={`Duration · ${settings.duration} seconds`}
            htmlFor="splash-duration"
            hint="People can always click or press Esc to skip it."
          >
            <input
              id="splash-duration"
              className="settings-range"
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={settings.duration}
              onChange={(event) => update({ duration: Number(event.target.value) })}
            />
          </Field>

          <Field label="When to show it">
            <Segmented
              label="When to show it"
              options={frequencyOptions}
              value={settings.frequency}
              onChange={(frequency) => update({ frequency })}
            />
          </Field>

          <div className="settings-row">
            <div>
              <div className="settings-field-label">Loading bar</div>
              <div className="settings-field-hint">A thin bar that fills while the screen is shown.</div>
            </div>
            <Toggle
              label="Show loading bar"
              checked={settings.showProgress}
              onChange={(showProgress) => update({ showProgress })}
            />
          </div>
        </fieldset>

        <div className="settings-preview">
          <div className="settings-field-label">Live preview</div>
          <div className="splash-frame" style={splashStyle(settings)}>
            <SplashBackdrop border={settings.border} />
            <div className="splash-frame-scale">
              <SplashContent
                key={`${settings.animation}-${settings.duration}-${settings.showProgress}`}
                settings={settings}
              />
            </div>
            {!settings.enabled && <div className="splash-frame-off">Splash screen is off</div>}
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button type="button" className="button button-secondary" onClick={reset}>
          <RotateCcw size={15} />
          Restore defaults
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={preview}
          disabled={!settings.enabled}
        >
          <Play size={15} />
          Preview full screen
        </button>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="settings-field">
      {htmlFor ? (
        <label className="settings-field-label" htmlFor={htmlFor}>{label}</label>
      ) : (
        <div className="settings-field-label">{label}</div>
      )}
      {children}
      {hint && <div className="settings-field-hint">{hint}</div>}
    </div>
  );
}

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      className="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    />
  );
}
