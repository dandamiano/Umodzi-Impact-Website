"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { findAudience } from "@/data/audiences";
import { findPackageLabel } from "@/data/packages";
import { findServiceLabel } from "@/data/services";
import { contactPage } from "@/lib/constants";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

const VIBES = contactPage.vibes;

const fieldClass =
  "mt-1.5 w-full border-2 border-brand-navy/15 bg-paper px-3 py-2 font-sans text-base text-brand-navy outline-none motion-safe:transition-colors placeholder:text-brand-navy/35 focus:border-brand-teal focus-visible:border-brand-teal";

const fieldErrorClass = "border-brand-orange focus:border-brand-orange";

type ContactBriefProps = {
  enquiryEmail?: string;
  /** Section background under a navy glass overlay: fixed (parallax) on desktop, scrolls normally on touch screens. */
  photo?: GalleryItem;
};

type BriefState = {
  name: string;
  organisation: string;
  size: string;
  vibes: string[];
  goal: string;
  email: string;
  phone: string;
};

type FieldErrors = Partial<
  Record<"name" | "size" | "vibes" | "goal" | "contact", string>
>;

const emptyBrief: BriefState = {
  name: "",
  organisation: "",
  size: "",
  vibes: [],
  goal: "",
  email: "",
  phone: "",
};

/** Group picked on the home page (`?group=…`), e.g. "Schools & institutions". */
const noSubscribe = () => () => {};
const readUrlGroup = () =>
  findAudience(new URLSearchParams(window.location.search).get("group"))
    ?.label ?? "";
const noUrlGroup = () => "";

/**
 * What the visitor clicked "ask about" on: a service or service group
 * (`?service=…`, e.g. "Logistics") or a package (`?package=…`, e.g. "Connect package").
 */
const readUrlService = () => {
  const params = new URLSearchParams(window.location.search);
  return (
    findServiceLabel(params.get("service")) ??
    findPackageLabel(params.get("package")) ??
    ""
  );
};

/** A package that matches a focus (`?package=transform`) pre-ticks that focus. */
const readUrlVibe = () => {
  const id = new URLSearchParams(window.location.search).get("package");
  return VIBES.some((vibe) => vibe.id === id) ? (id as string) : "";
};

/** Loose check: something@something.tld, no spaces. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function composeBrief(brief: BriefState, group: string, service: string) {
  const vibeLabels = brief.vibes
    .map((id) => VIBES.find((vibe) => vibe.id === id)?.label ?? id)
    .join(", ");

  return [
    contactPage.briefHeading,
    "",
    group ? `Group: ${group}` : null,
    service ? `Asking about: ${service}` : null,
    `Name: ${brief.name}`,
    brief.organisation ? `Organisation: ${brief.organisation}` : null,
    `Group size: ${brief.size}`,
    `Focus: ${vibeLabels || "-"}`,
    `Goal: ${brief.goal}`,
    brief.email ? `Email: ${brief.email}` : null,
    brief.phone ? `WhatsApp / phone: ${brief.phone}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

function validateBrief(brief: BriefState): FieldErrors {
  const errors: FieldErrors = {};

  if (!brief.name.trim()) errors.name = contactPage.errors.name;
  if (!brief.size.trim()) errors.size = contactPage.errors.size;
  if (brief.vibes.length === 0) errors.vibes = contactPage.errors.vibes;
  if (!brief.goal.trim()) errors.goal = contactPage.errors.goal;
  if (!brief.email.trim() && !brief.phone.trim()) {
    errors.contact = contactPage.errors.contact;
  } else if (brief.email.trim() && !EMAIL_PATTERN.test(brief.email.trim())) {
    errors.contact = contactPage.errors.email;
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-brand-orange">
      {message}
    </p>
  );
}

export function ContactBrief({ enquiryEmail, photo }: ContactBriefProps) {
  const [typedBrief, setBrief] = useState<BriefState>(emptyBrief);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const urlGroup = useSyncExternalStore(noSubscribe, readUrlGroup, noUrlGroup);
  const [groupCleared, setGroupCleared] = useState(false);
  const group = groupCleared ? "" : urlGroup;

  const urlService = useSyncExternalStore(noSubscribe, readUrlService, noUrlGroup);
  const [serviceCleared, setServiceCleared] = useState(false);
  const service = serviceCleared ? "" : urlService;

  const urlVibe = useSyncExternalStore(noSubscribe, readUrlVibe, noUrlGroup);
  const [vibesTouched, setVibesTouched] = useState(false);
  const brief = useMemo(
    () =>
      !vibesTouched && urlVibe ? { ...typedBrief, vibes: [urlVibe] } : typedBrief,
    [typedBrief, vibesTouched, urlVibe],
  );

  // The form (and its focused submit button) unmounts on success; move focus
  // to the success heading so keyboard and screen reader users aren't dropped
  // at the top of the page.
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (submitted) successHeadingRef.current?.focus();
  }, [submitted]);

  const message = useMemo(
    () => composeBrief(brief, group, service),
    [brief, group, service],
  );

  const toggleVibe = (id: string) => {
    const startVibes = brief.vibes;
    setVibesTouched(true);
    setBrief((current) => {
      const vibes = vibesTouched ? current.vibes : startVibes;
      const exists = vibes.includes(id);
      return {
        ...current,
        vibes: exists ? vibes.filter((vibe) => vibe !== id) : [...vibes, id],
      };
    });
    setErrors((current) => {
      if (!current.vibes) return current;
      const next = { ...current };
      delete next.vibes;
      return next;
    });
  };

  const clearFieldError = (key: keyof FieldErrors) => {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || submitted) return;

    setFormError(null);
    const nextErrors = validateBrief(brief);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const focusId =
        firstKey === "vibes"
          ? "contact-vibe-connect"
          : firstKey === "contact"
            ? "contact-email"
            : `contact-${firstKey}`;
      document.getElementById(focusId)?.focus();
      return;
    }

    setSubmitting(true);

    try {
      setSubmitted(true);
      setCopied(false);

      if (enquiryEmail) {
        const subject = encodeURIComponent(
          `Team brief from ${brief.name.trim()}`,
        );
        const body = encodeURIComponent(composeBrief(brief, group, service));
        window.location.href = `mailto:${enquiryEmail}?subject=${subject}&body=${body}`;
      }
    } catch {
      setSubmitted(false);
      setFormError(contactPage.errors.submit);
    } finally {
      setSubmitting(false);
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
      setFormError(contactPage.errors.submit);
    }
  };

  return (
    <section
      id="mission-brief"
      aria-labelledby="mission-brief-heading"
      className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-brand-navy pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {photo ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-[center_40%] bg-no-repeat pointer-fine:bg-fixed motion-reduce:bg-scroll"
              style={{ backgroundImage: `url(${withBasePath(photo.src)})` }}
            />
            {/* Navy glass overlay: darkest behind the heading, letting more photo through towards the form */}
            <div className="absolute inset-0 bg-brand-navy/80 backdrop-blur-[2px] lg:bg-transparent lg:bg-gradient-to-r lg:from-brand-navy/92 lg:via-brand-navy/80 lg:to-brand-navy/60" />
          </>
        ) : null}
        {/* Soft shadow under the hero's edge, so the hero sits on top of this section */}
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/30 to-transparent sm:h-14" />
        {/* Warm glow so the navy doesn't feel flat */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,color-mix(in_srgb,var(--color-brand-orange)_22%,transparent),transparent_55%)]" />
        <span className="absolute top-12 right-[10%] size-2 rotate-12 bg-brand-orange/80" />
      </div>

      <Container className="relative">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
        <header className="home-rise relative max-w-xl lg:sticky lg:top-28">
          <span
            className="gallery-stamp mb-3 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {contactPage.briefStamp}
          </span>
          <h2
            id="mission-brief-heading"
            className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            {contactPage.briefTitle}
          </h2>
          <p className="mt-4 max-w-lg font-serif text-xl leading-snug text-white/80 sm:text-2xl">
            {contactPage.briefLede}
          </p>

        </header>

        <div className="gallery-rise relative w-full max-w-2xl lg:justify-self-end">
          <span
            aria-hidden="true"
            className="gallery-tape absolute -top-2 left-8 z-20 -rotate-6 sm:left-12"
          />
          <span
            aria-hidden="true"
            className="gallery-tape absolute -top-1 right-8 z-20 rotate-6 sm:right-12"
          />

          <div className="relative border border-white/20 bg-white/10 p-4 shadow-[0_24px_60px_rgb(0_0_0/0.35)] ring-1 ring-white/5 ring-inset backdrop-blur-md sm:p-6">
            {submitted ? (
              <div
                className="space-y-4 motion-safe:animate-[home-rise_0.7s_cubic-bezier(0.22,1,0.36,1)_both]"
                role="status"
                aria-live="polite"
              >
                <p className="gallery-stamp inline-block rotate-[-4deg] border-2 border-brand-orange/70 bg-wash-orange px-3 py-1 font-display text-xs font-semibold tracking-[0.16em] text-brand-navy uppercase">
                  {contactPage.successStamp}
                </p>
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="font-display text-2xl font-medium tracking-tight text-white outline-none"
                >
                  {contactPage.successTitle}
                </h3>
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {contactPage.successBody}
                </p>
                <p className="text-sm leading-relaxed text-white/70">
                  {enquiryEmail ? (
                    <>
                      {contactPage.successWithEmail} {contactPage.successFollowUp}
                    </>
                  ) : (
                    contactPage.successWithoutEmail
                  )}
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap border-2 border-dashed border-brand-navy/20 bg-wash-teal p-3 font-sans text-sm leading-relaxed text-brand-navy">
                  {message}
                </pre>
                {formError ? (
                  <p
                    role="alert"
                    className="border-2 border-brand-orange/50 bg-wash-orange px-3 py-2 text-sm text-brand-navy"
                  >
                    {formError}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-3">
                  <Button type="button" variant="primary" onClick={copyBrief}>
                    {copied ? contactPage.copiedLabel : contactPage.copyLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setBrief(emptyBrief);
                      setVibesTouched(true);
                      setCopied(false);
                      setErrors({});
                      setFormError(null);
                    }}
                  >
                    {contactPage.resetLabel}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                {group ? (
                  <p className="flex flex-wrap items-center gap-2 text-sm text-white/70">
                    <span className="font-display text-xs font-medium text-white sm:text-sm">
                      {contactPage.groupLabel}
                    </span>
                    <span className="gallery-stamp border border-brand-teal/40 bg-wash-teal px-2.5 py-1 font-display text-sm font-medium text-brand-navy">
                      {group}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGroupCleared(true)}
                      className="font-display text-xs text-white/70 underline underline-offset-4 hover:text-white"
                    >
                      {contactPage.groupClear}
                    </button>
                  </p>
                ) : null}
                {service ? (
                  <p className="flex flex-wrap items-center gap-2 text-sm text-white/70">
                    <span className="font-display text-xs font-medium text-white sm:text-sm">
                      {contactPage.serviceLabel}
                    </span>
                    <span className="gallery-stamp border border-brand-orange/40 bg-wash-orange px-2.5 py-1 font-display text-sm font-medium text-brand-navy">
                      {service}
                    </span>
                    <button
                      type="button"
                      onClick={() => setServiceCleared(true)}
                      className="font-display text-xs text-white/70 underline underline-offset-4 hover:text-white"
                    >
                      {contactPage.groupClear}
                    </button>
                  </p>
                ) : null}
                <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr_1fr]">
                  <label className="block min-w-0" htmlFor="contact-name">
                    <span className="font-display text-xs font-medium text-white sm:text-sm">
                      {contactPage.nameLabel}{" "}
                      <span className="text-brand-orange" aria-hidden="true">
                        *
                      </span>
                    </span>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      value={brief.name}
                      onChange={(event) => {
                        const name = event.target.value;
                        setBrief((current) => ({ ...current, name }));
                        clearFieldError("name");
                      }}
                      className={cn(fieldClass, errors.name && fieldErrorClass)}
                    />
                    <FieldError id="contact-name-error" message={errors.name} />
                  </label>

                  <label className="block min-w-0" htmlFor="contact-size">
                    <span className="font-display text-xs font-medium text-white sm:text-sm">
                      {contactPage.sizeLabel}{" "}
                      <span className="text-brand-orange" aria-hidden="true">
                        *
                      </span>
                    </span>
                    <input
                      id="contact-size"
                      name="size"
                      inputMode="numeric"
                      placeholder={contactPage.sizePlaceholder}
                      required
                      aria-invalid={Boolean(errors.size)}
                      aria-describedby={
                        errors.size ? "contact-size-error" : undefined
                      }
                      value={brief.size}
                      onChange={(event) => {
                        const size = event.target.value;
                        setBrief((current) => ({ ...current, size }));
                        clearFieldError("size");
                      }}
                      className={cn(fieldClass, errors.size && fieldErrorClass)}
                    />
                    <FieldError id="contact-size-error" message={errors.size} />
                  </label>

                  <label className="block min-w-0 sm:col-span-1" htmlFor="contact-org">
                    <span className="font-display text-xs font-medium text-white sm:text-sm">
                      {contactPage.orgLabel}{" "}
                      <span className="font-normal text-white/65">
                        ({contactPage.orgHint})
                      </span>
                    </span>
                    <input
                      id="contact-org"
                      name="organisation"
                      autoComplete="organization"
                      value={brief.organisation}
                      onChange={(event) => {
                        const organisation = event.target.value;
                        setBrief((current) => ({ ...current, organisation }));
                      }}
                      className={fieldClass}
                    />
                  </label>
                </div>

                <fieldset aria-describedby="contact-vibe-hint">
                  <legend className="font-display text-xs font-medium text-white sm:text-sm">
                    {contactPage.vibeLabel}{" "}
                    <span className="text-brand-orange" aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <p id="contact-vibe-hint" className="mt-0.5 text-xs text-white/65">
                    {contactPage.vibeHint}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {VIBES.map((vibe) => {
                      const active = brief.vibes.includes(vibe.id);
                      return (
                        <label
                          key={vibe.id}
                          title={vibe.blurb}
                          className={cn(
                            "cursor-pointer border-2 px-2.5 py-1.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-orange font-display text-xs font-semibold tracking-tight uppercase motion-safe:transition-[background-color,border-color] motion-safe:duration-200 sm:text-sm",
                            active
                              ? "border-brand-orange bg-brand-orange text-brand-navy"
                              : "border-white/25 bg-white/10 text-white hover:border-white/60 hover:bg-white/15",
                          )}
                        >
                          <input
                            id={`contact-vibe-${vibe.id}`}
                            type="checkbox"
                            className="sr-only"
                            checked={active}
                            onChange={() => toggleVibe(vibe.id)}
                            aria-invalid={Boolean(errors.vibes)}
                            aria-describedby={
                              errors.vibes ? "contact-vibes-error" : undefined
                            }
                          />
                          {vibe.label}
                        </label>
                      );
                    })}
                  </div>
                  <FieldError id="contact-vibes-error" message={errors.vibes} />
                </fieldset>

                <label className="block" htmlFor="contact-goal">
                  <span className="font-display text-xs font-medium text-white sm:text-sm">
                    {contactPage.goalLabel}{" "}
                    <span className="text-brand-orange" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <textarea
                    id="contact-goal"
                    name="goal"
                    rows={2}
                    required
                    placeholder={contactPage.goalPlaceholder}
                    aria-invalid={Boolean(errors.goal)}
                    aria-describedby={
                      errors.goal ? "contact-goal-error" : undefined
                    }
                    value={brief.goal}
                    onChange={(event) => {
                      const goal = event.target.value;
                      setBrief((current) => ({ ...current, goal }));
                      clearFieldError("goal");
                    }}
                    className={cn(
                      fieldClass,
                      "resize-y",
                      errors.goal && fieldErrorClass,
                    )}
                  />
                  <FieldError id="contact-goal-error" message={errors.goal} />
                </label>

                <div>
                  <p
                    id="contact-reach-hint"
                    className="font-display text-xs font-medium text-white sm:text-sm"
                  >
                    {contactPage.reachLabel}{" "}
                    <span className="font-sans font-normal text-white/65">
                      · {contactPage.contactHint}
                    </span>
                  </p>
                  <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
                    <label className="block min-w-0" htmlFor="contact-email">
                      <span className="sr-only">{contactPage.emailLabel}</span>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder={contactPage.emailLabel}
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={
                          errors.contact ? "contact-contact-error" : undefined
                        }
                        value={brief.email}
                        onChange={(event) => {
                          const email = event.target.value;
                          setBrief((current) => ({ ...current, email }));
                          clearFieldError("contact");
                        }}
                        className={cn(
                          fieldClass,
                          "mt-0",
                          errors.contact && fieldErrorClass,
                        )}
                        suppressHydrationWarning
                      />
                    </label>

                    <label className="block min-w-0" htmlFor="contact-phone">
                      <span className="sr-only">{contactPage.phoneLabel}</span>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder={contactPage.phoneLabel}
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={
                          errors.contact ? "contact-contact-error" : undefined
                        }
                        value={brief.phone}
                        onChange={(event) => {
                          const phone = event.target.value;
                          setBrief((current) => ({ ...current, phone }));
                          clearFieldError("contact");
                        }}
                        className={cn(
                          fieldClass,
                          "mt-0",
                          errors.contact && fieldErrorClass,
                        )}
                      />
                    </label>
                  </div>
                  <FieldError
                    id="contact-contact-error"
                    message={errors.contact}
                  />
                </div>

                {formError ? (
                  <p
                    role="alert"
                    className="border-2 border-brand-orange/50 bg-wash-orange px-3 py-2 text-sm text-brand-navy"
                  >
                    {formError}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="large"
                    disabled={submitting}
                    className="rotate-0 sm:rotate-1"
                  >
                    {submitting
                      ? contactPage.submitBusyLabel
                      : contactPage.submitLabel}
                  </Button>
                  <p className="text-xs leading-snug text-white/65 sm:text-sm">
                    {contactPage.submitReassurance}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
