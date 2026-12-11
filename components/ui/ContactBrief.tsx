"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { contactPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

const VIBES = contactPage.vibes;

const fieldClass =
  "mt-1.5 w-full border border-brand-navy/15 bg-paper px-3 py-2.5 font-sans text-base text-brand-navy outline-none motion-safe:transition-[border-color,box-shadow] placeholder:text-brand-navy/35 focus:border-brand-teal focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-brand-teal)_18%,transparent)] focus-visible:border-brand-teal";

const fieldErrorClass =
  "border-brand-orange focus:border-brand-orange focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-brand-orange)_20%,transparent)]";

type ContactBriefProps = {
  enquiryEmail?: string;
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

function composeBrief(brief: BriefState) {
  const vibeLabels = brief.vibes
    .map((id) => VIBES.find((vibe) => vibe.id === id)?.label ?? id)
    .join(", ");

  return [
    "Umodzi Impact mission brief",
    "",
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
  const [brief, setBrief] = useState<BriefState>(emptyBrief);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const message = useMemo(() => composeBrief(brief), [brief]);

  const toggleVibe = (id: string) => {
    setBrief((current) => {
      const exists = current.vibes.includes(id);
      return {
        ...current,
        vibes: exists
          ? current.vibes.filter((vibe) => vibe !== id)
          : [...current.vibes, id],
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
        const body = encodeURIComponent(composeBrief(brief));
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
      className="relative z-0 scroll-mt-24 overflow-x-clip bg-mist py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-teal)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-orange)_10%,transparent),transparent_48%)]" />
        <span className="absolute top-16 right-[12%] size-2 rotate-45 bg-brand-orange/40" />
        <span className="absolute bottom-20 left-[8%] hidden size-10 rounded-full border border-dashed border-brand-navy/12 sm:block" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {contactPage.briefStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {contactPage.briefMeta}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="grid lg:grid-cols-[minmax(14rem,0.78fr)_minmax(0,1.22fr)]">
            {/* Intro + photo column */}
            <div className="relative flex flex-col border-b border-brand-navy/10 lg:border-r lg:border-b-0">
              <div className="relative bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-wash-orange)_55%,transparent),transparent_70%)] px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:pt-8 lg:pb-5">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
                />

                <h2
                  id="mission-brief-heading"
                  className="font-billboard text-[clamp(1.55rem,3.2vw,2.35rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
                >
                  <span className="block">{contactPage.briefTitleLead}</span>
                  <span className="mt-1 block text-brand-orange">
                    {contactPage.briefTitlePunch}
                  </span>
                </h2>

                <p className="relative mt-4 max-w-sm border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:pl-4 sm:text-xl">
                  {contactPage.briefLede}
                </p>
              </div>

              {photo ? (
                <div className="relative min-h-[14rem] flex-1 bg-mist sm:min-h-[16rem] lg:min-h-[18rem]">
                  <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-brand-orange"
                    />
                    {contactPage.briefPhotoStamp}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 z-10 h-5 w-5 border-t-2 border-r-2 border-brand-orange"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b-2 border-l-2 border-brand-orange"
                  />
                  <GalleryImage
                    image={photo}
                    sizes="(min-width: 1024px) 32vw, 90vw"
                    className="absolute inset-0 size-full object-cover object-center"
                  />
                </div>
              ) : null}
            </div>

            {/* Form sheet */}
            <div className="relative bg-mist/40 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-brand-orange/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-brand-orange/50"
              />

              {submitted ? (
                <div
                  className="space-y-4 motion-safe:animate-[home-rise_0.7s_cubic-bezier(0.22,1,0.36,1)_both]"
                  role="status"
                  aria-live="polite"
                >
                  <p className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-brand-orange"
                    />
                    {contactPage.successStamp}
                  </p>
                  <h3 className="font-billboard text-2xl font-extrabold tracking-[-0.03em] text-brand-navy uppercase sm:text-3xl">
                    {contactPage.successTitle}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-brand-navy/80 sm:text-base">
                    {enquiryEmail
                      ? `${contactPage.successWithEmail} ${contactPage.successFollowUp}`
                      : contactPage.successWithoutEmail}
                  </p>
                  <p className="text-sm leading-relaxed text-brand-navy/70">
                    {contactPage.successBody}
                  </p>
                  <pre className="overflow-x-auto whitespace-pre-wrap border border-dashed border-brand-navy/20 bg-paper p-3 font-sans text-sm leading-relaxed text-brand-navy">
                    {message}
                  </pre>
                  {formError ? (
                    <p
                      role="alert"
                      className="border border-brand-orange/50 bg-wash-orange px-3 py-2 text-sm text-brand-navy"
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
                <form
                  onSubmit={onSubmit}
                  className="relative space-y-4 border border-brand-navy/10 bg-paper p-4 shadow-[2px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_6%,transparent)] sm:space-y-5 sm:p-5"
                  noValidate
                >
                  <div className="grid gap-3 sm:grid-cols-[1.35fr_0.75fr] sm:gap-4">
                    <label className="block min-w-0" htmlFor="contact-name">
                      <span className="font-display text-xs font-medium text-brand-navy sm:text-sm">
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
                        className={cn(
                          fieldClass,
                          errors.name && fieldErrorClass,
                        )}
                      />
                      <FieldError
                        id="contact-name-error"
                        message={errors.name}
                      />
                    </label>

                    <label className="block min-w-0" htmlFor="contact-size">
                      <span className="font-display text-xs font-medium text-brand-navy sm:text-sm">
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
                        className={cn(
                          fieldClass,
                          errors.size && fieldErrorClass,
                        )}
                      />
                      <FieldError
                        id="contact-size-error"
                        message={errors.size}
                      />
                    </label>

                    <label
                      className="block min-w-0 sm:col-span-2"
                      htmlFor="contact-org"
                    >
                      <span className="font-display text-xs font-medium text-brand-navy sm:text-sm">
                        {contactPage.orgLabel}{" "}
                        <span className="font-normal text-brand-navy/45">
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
                          setBrief((current) => ({
                            ...current,
                            organisation,
                          }));
                        }}
                        className={fieldClass}
                      />
                    </label>
                  </div>

                  <fieldset aria-describedby="contact-vibe-hint">
                    <legend className="font-display text-xs font-medium text-brand-navy sm:text-sm">
                      {contactPage.vibeLabel}{" "}
                      <span className="text-brand-orange" aria-hidden="true">
                        *
                      </span>
                    </legend>
                    <p id="contact-vibe-hint" className="sr-only">
                      {contactPage.vibeHint}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {VIBES.map((vibe) => {
                        const active = brief.vibes.includes(vibe.id);
                        return (
                          <label
                            key={vibe.id}
                            title={vibe.blurb}
                            className={cn(
                              "relative flex cursor-pointer items-center justify-center border px-2.5 py-2.5 text-center font-display text-xs font-semibold tracking-[0.04em] uppercase motion-safe:transition-[background-color,border-color,transform,box-shadow] motion-safe:duration-200 sm:text-sm",
                              active
                                ? "-translate-y-0.5 border-brand-navy bg-brand-orange text-brand-navy shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_16%,transparent)]"
                                : "border-brand-navy/12 bg-mist text-brand-navy/75 hover:border-brand-orange/50 hover:text-brand-navy",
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
                            {active ? (
                              <span
                                aria-hidden="true"
                                className="absolute top-1.5 right-1.5 size-1.5 rotate-45 bg-brand-navy"
                              />
                            ) : null}
                            {vibe.label}
                          </label>
                        );
                      })}
                    </div>
                    <FieldError
                      id="contact-vibes-error"
                      message={errors.vibes}
                    />
                  </fieldset>

                  <label className="block" htmlFor="contact-goal">
                    <span className="font-display text-xs font-medium text-brand-navy sm:text-sm">
                      {contactPage.goalLabel}{" "}
                      <span className="text-brand-orange" aria-hidden="true">
                        *
                      </span>
                    </span>
                    <textarea
                      id="contact-goal"
                      name="goal"
                      rows={3}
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
                        "min-h-[5rem] resize-y bg-mist/50",
                        errors.goal && fieldErrorClass,
                      )}
                    />
                    <FieldError id="contact-goal-error" message={errors.goal} />
                  </label>

                  <div>
                    <p
                      id="contact-reach-hint"
                      className="font-display text-xs font-medium text-brand-navy sm:text-sm"
                    >
                      {contactPage.reachLabel}{" "}
                      <span className="font-sans font-normal text-brand-navy/50">
                        · {contactPage.contactHint}
                      </span>
                    </p>
                    <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
                      <label className="block min-w-0" htmlFor="contact-email">
                        <span className="sr-only">
                          {contactPage.emailLabel}
                        </span>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder={contactPage.emailLabel}
                          aria-invalid={Boolean(errors.contact)}
                          aria-describedby={
                            errors.contact
                              ? "contact-contact-error"
                              : undefined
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
                        <span className="sr-only">
                          {contactPage.phoneLabel}
                        </span>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder={contactPage.phoneLabel}
                          aria-invalid={Boolean(errors.contact)}
                          aria-describedby={
                            errors.contact
                              ? "contact-contact-error"
                              : undefined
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
                      className="border border-brand-orange/50 bg-wash-orange px-3 py-2 text-sm text-brand-navy"
                    >
                      {formError}
                    </p>
                  ) : null}

                  <div className="flex flex-col gap-3 border-t border-dashed border-brand-navy/15 bg-wash-orange/40 -mx-4 -mb-4 px-4 py-4 sm:-mx-5 sm:-mb-5 sm:px-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="large"
                        disabled={submitting}
                      >
                        {submitting
                          ? contactPage.submitBusyLabel
                          : contactPage.submitLabel}
                      </Button>
                      <p className="max-w-xs text-xs leading-snug text-brand-navy/55 sm:text-sm">
                        {contactPage.submitReassurance}
                      </p>
                    </div>
                    <a
                      href="#contact-channels"
                      className="font-display text-sm font-medium text-brand-navy/65 underline decoration-brand-orange/70 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy"
                    >
                      {contactPage.escapeHint} →
                    </a>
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
