"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons";
import { OrderPreview } from "@/components/order-preview";
import { galleryAlbumById } from "@/lib/gallery";
import { readOrderDraft, writeOrderDraft } from "@/lib/order-draft";
import {
  OCCASIONS,
  ORDER_COVERS,
  ORDER_STEPS,
  PHOTO_COUNTS,
  buildOrderMessage,
  buildSuggestedTitle,
  formatDetails,
  isAzerbaijanPhone,
  orderCopy,
  type OccasionId,
  type OrderField,
  type PhotoCountId,
} from "@/lib/order-config";
import { whatsappHref } from "@/lib/whatsapp";

type Problems = Record<string, string>;

const FOCUS_ORDER = [
  "occasion",
  "place",
  "first",
  "second",
  "name",
  "when",
  "school",
  "year",
  "note",
  "title",
  "photos",
  "contact-name",
  "phone",
];

function firstProblemKey(problems: Problems) {
  return FOCUS_ORDER.find((key) => problems[key]) ?? Object.keys(problems)[0];
}

function focusProblem(problems: Problems) {
  const key = firstProblemKey(problems);
  if (!key) return;
  requestAnimationFrame(() => {
    document.getElementById(`order-${key}`)?.focus();
  });
}

function openWhatsapp(href: string) {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (!coarse) {
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    if (opened) return;
  }
  window.location.assign(href);
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-coral-deep">
      {message}
    </p>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
  placeholder,
  autoComplete,
  maxLength,
  enterKeyHint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: "text" | "number" | "tel";
  inputMode?: "text" | "numeric" | "tel";
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
  enterKeyHint?: "next" | "send";
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        className="field mt-2"
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        enterKeyHint={enterKeyHint}
        spellCheck={type === "text" ? false : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function ChipGroup({
  id,
  legend,
  hideLegend = false,
  name,
  value,
  options,
  error,
  onChange,
}: {
  id: string;
  legend: string;
  hideLegend?: boolean;
  name: string;
  value: string | null;
  options: readonly { id: string; label: string }[];
  error?: string;
  onChange: (id: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
      className="min-w-0 outline-none"
    >
      <legend className={hideLegend ? "sr-only" : "text-sm font-semibold"}>{legend}</legend>
      <div className={`flex flex-wrap gap-2 ${hideLegend ? "" : "mt-3"}`}>
        {options.map((option) => (
          <label key={option.id} className="choice-chip">
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function detailInputMode(field: OrderField): "text" | "numeric" {
  if (field.input === "number" || field.numeric) return "numeric";
  return "text";
}

export function OrderSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pendingHeadingFocus = useRef(false);
  const albumId = useSearchParams().get("album");
  const [step, setStep] = useState(0);
  const [occasionId, setOccasionId] = useState<OccasionId | null>(null);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [titleOverride, setTitleOverride] = useState<string | null>(null);
  const [coverId, setCoverId] = useState(ORDER_COVERS[0].id);
  const [photoId, setPhotoId] = useState<PhotoCountId | null>(null);
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [gift, setGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [errors, setErrors] = useState<Problems>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fromGallery = galleryAlbumById(albumId);
    if (fromGallery) {
      setOccasionId("travel");
      setDetails({ place: fromGallery.place, year: fromGallery.year });
      setTitleOverride(null);
      setStep(1);
    } else {
      const draft = readOrderDraft();
      if (draft) {
        setStep(draft.step);
        setOccasionId(draft.occasionId);
        setDetails(draft.details);
        setTitleOverride(draft.titleOverride);
        setCoverId(draft.coverId);
        setPhotoId(draft.photoId);
        setContactName(draft.contactName);
        setPhone(draft.phone);
        setGift(draft.gift);
        setGiftNote(draft.giftNote);
      }
    }
    setReady(true);
  }, [albumId]);

  const occasion = OCCASIONS.find((item) => item.id === occasionId) ?? null;
  const suggestion = occasion ? buildSuggestedTitle(occasion, details) : "";
  const title = titleOverride ?? suggestion;
  const cover = ORDER_COVERS.find((item) => item.id === coverId) ?? ORDER_COVERS[0];
  const stepMeta = ORDER_STEPS[step];

  useLayoutEffect(() => {
    if (!pendingHeadingFocus.current) return;
    pendingHeadingFocus.current = false;
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (!ready) return;
    writeOrderDraft({
      step,
      occasionId,
      details,
      titleOverride,
      coverId,
      photoId,
      contactName,
      phone,
      gift,
      giftNote,
    });
  }, [ready, step, occasionId, details, titleOverride, coverId, photoId, contactName, phone, gift, giftNote]);

  function clearError(key: string) {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function goTo(nextStep: number) {
    setErrors({});
    pendingHeadingFocus.current = true;
    setStep(nextStep);
  }

  function chooseOccasion(id: OccasionId) {
    const nextOccasion = OCCASIONS.find((item) => item.id === id);
    setOccasionId(id);
    setTitleOverride(null);
    if (nextOccasion) {
      setDetails((current) => {
        const next = { ...current };
        for (const field of nextOccasion.fields) {
          if (field.defaultYear && !next[field.id]?.trim()) {
            next[field.id] = String(new Date().getFullYear());
          }
        }
        return next;
      });
    }
    clearError("occasion");
  }

  function setDetail(id: string, value: string) {
    setDetails((current) => ({ ...current, [id]: value }));
    clearError(id);
  }

  function problemsFor(target: number) {
    const next: Problems = {};
    if (!occasion) next.occasion = orderCopy.errors.occasion;
    if (target >= 1 && occasion) {
      for (const field of occasion.fields) {
        if (!details[field.id]?.trim()) next[field.id] = orderCopy.errors.required;
      }
      if (!title.trim()) next.title = orderCopy.errors.title;
      if (!photoId) next.photos = orderCopy.errors.photos;
    }
    if (target >= 2) {
      if (!contactName.trim()) next["contact-name"] = orderCopy.errors.name;
      if (!isAzerbaijanPhone(phone)) next.phone = orderCopy.errors.phone;
    }
    return next;
  }

  function relevantProblems(target: number, problems: Problems) {
    if (target === 0) return problems.occasion ? { occasion: problems.occasion } : {};
    if (target === 1) {
      const picked: Problems = {};
      if (problems.occasion) picked.occasion = problems.occasion;
      for (const field of occasion?.fields ?? []) {
        if (problems[field.id]) picked[field.id] = problems[field.id];
      }
      if (problems.title) picked.title = problems.title;
      if (problems.photos) picked.photos = problems.photos;
      return picked;
    }
    return problems;
  }

  function next() {
    const problems = relevantProblems(step, problemsFor(step));
    if (Object.keys(problems).length > 0) {
      setErrors(problems);
      focusProblem(problems);
      return;
    }
    goTo(step + 1);
  }

  function stepForProblems(problems: Problems) {
    if (problems.occasion) return 0;
    const coverProblem =
      problems.title ||
      problems.photos ||
      occasion?.fields.some((field) => problems[field.id]);
    return coverProblem ? 1 : 2;
  }

  function submit() {
    const problems = problemsFor(2);
    if (Object.keys(problems).length > 0 || !occasion || !photoId) {
      const target = stepForProblems(problems);
      const visible =
        target === 0
          ? { occasion: problems.occasion }
          : target === 1
            ? relevantProblems(1, problems)
            : problems;
      setErrors(visible);
      if (target !== step) {
        pendingHeadingFocus.current = false;
        setStep(target);
      }
      requestAnimationFrame(() => focusProblem(visible));
      return;
    }

    const photo = PHOTO_COUNTS.find((item) => item.id === photoId);
    if (!photo) return;
    openWhatsapp(
      whatsappHref(
        buildOrderMessage({
          occasion: occasion.label,
          details: formatDetails(occasion, details),
          title: title.trim(),
          colorName: cover.name,
          photoCount: photo.label,
          gift: gift ? orderCopy.giftYes : orderCopy.giftNo,
          giftNote: gift ? giftNote : "",
          name: contactName.trim(),
        }),
      ),
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    submit();
  }

  return (
    <div lang="az" className="mx-auto max-w-6xl overflow-x-clip">
        <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">{orderCopy.eyebrow}</p>
        <h1 className="mt-3 max-w-xl font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
          {orderCopy.title}
        </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">{orderCopy.body}</p>
          <p className="mt-3 text-sm font-semibold">{orderCopy.priceLine}</p>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <OrderPreview color={cover.hex} colorName={cover.name} title={title} />
          </div>

          <form className="min-w-0" noValidate onSubmit={onSubmit}>
            <nav aria-label={orderCopy.stepsLabel}>
              <ol className="m-0 flex list-none flex-wrap items-center gap-x-1 gap-y-2 p-0">
                {ORDER_STEPS.map((item, index) => {
                  const active = index === step;
                  const done = index < step;
                  const marker = (
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                        active
                          ? "bg-coral text-[#2a1410]"
                          : done
                            ? "bg-ink text-bg"
                            : "border border-line text-muted"
                      }`}
                    >
                      {index + 1}
                    </span>
                  );
                  return (
                    <li
                      key={item.id}
                      aria-current={active ? "step" : undefined}
                      className="flex items-center gap-1"
                    >
                      {done ? (
                        <button
                          type="button"
                          className="flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold"
                          onClick={() => goTo(index)}
                        >
                          {marker}
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ) : (
                        <span
                          className={`flex min-h-11 items-center gap-2 text-sm font-semibold ${
                            active ? "text-ink" : "text-muted"
                          }`}
                        >
                          {marker}
                          <span className="leading-tight">{item.label}</span>
                        </span>
                      )}
                      {index < ORDER_STEPS.length - 1 ? (
                        <span aria-hidden="true" className="px-0.5 text-muted">
                          →
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <h3
              ref={headingRef}
              tabIndex={-1}
              className="order-step-heading mt-6 font-display text-4xl leading-none outline-none"
            >
              {stepMeta.heading}
            </h3>

            <div className="mt-6 grid gap-6">
              {step === 0 ? (
                <ChipGroup
                  id="order-occasion"
                  legend={ORDER_STEPS[0].label}
                  hideLegend
                  name="order-occasion"
                  value={occasionId}
                  options={OCCASIONS.map((item) => ({ id: item.id, label: item.label }))}
                  error={errors.occasion}
                  onChange={(id) => chooseOccasion(id as OccasionId)}
                />
              ) : null}

              {step === 1 && occasion ? (
                <>
                  <div className="flex max-w-lg flex-wrap items-start gap-3">
                    {occasion.fields.map((field) => {
                      const short = field.input === "number" || field.numeric;
                      return (
                        <div
                          key={field.id}
                          className={
                            short
                              ? "w-24"
                              : occasion.fields.length === 1
                                ? "w-full max-w-xs"
                                : "min-w-0 flex-1"
                          }
                        >
                          <TextField
                            id={`order-${field.id}`}
                            label={field.label}
                            placeholder={field.placeholder}
                            value={details[field.id] ?? ""}
                            type={field.input === "number" ? "number" : "text"}
                            inputMode={detailInputMode(field)}
                            autoComplete="off"
                            maxLength={field.input === "number" ? undefined : field.maxLength}
                            enterKeyHint="next"
                            error={errors[field.id]}
                            onChange={(value) => setDetail(field.id, value)}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <fieldset>
                    <legend className="text-sm font-semibold">{orderCopy.colorLabel}</legend>
                    <div className="order-colors mt-3 grid w-fit max-w-full grid-cols-5 gap-1 sm:grid-cols-10">
                      {ORDER_COVERS.map((item) => (
                        <label key={item.id} className="swatch-label">
                          <input
                            type="radio"
                            name="order-cover"
                            className="sr-only"
                            checked={cover.id === item.id}
                            onChange={() => setCoverId(item.id)}
                          />
                          <span className="swatch" style={{ backgroundColor: item.hex }} />
                          <span className="sr-only">{item.name}</span>
                        </label>
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-muted">
                      {orderCopy.selected}: {cover.name}
                    </p>
                  </fieldset>

                  <div className="max-w-sm">
                    <TextField
                      id="order-title"
                      label={orderCopy.titleLabel}
                      placeholder={orderCopy.titlePlaceholder}
                      value={title}
                      autoComplete="off"
                      maxLength={orderCopy.titleMaxLength}
                      enterKeyHint="next"
                      error={errors.title}
                      onChange={(value) => {
                        setTitleOverride(value);
                        clearError("title");
                      }}
                    />
                    {errors.title ? null : (
                      <p className="mt-2 text-sm text-muted">{orderCopy.titleHint}</p>
                    )}
                  </div>

                  <ChipGroup
                    id="order-photos"
                    legend={orderCopy.photosLabel}
                    name="order-photos"
                    value={photoId}
                    options={PHOTO_COUNTS}
                    error={errors.photos}
                    onChange={(id) => {
                      setPhotoId(id as PhotoCountId);
                      clearError("photos");
                    }}
                  />
                  <p className="-mt-3 text-sm text-muted">{orderCopy.photoHint}</p>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <div className="flex max-w-lg flex-wrap items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <TextField
                        id="order-contact-name"
                        label={orderCopy.nameLabel}
                        placeholder={orderCopy.namePlaceholder}
                        value={contactName}
                        autoComplete="name"
                        maxLength={48}
                        enterKeyHint="next"
                        error={errors["contact-name"]}
                        onChange={(value) => {
                          setContactName(value);
                          clearError("contact-name");
                        }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <TextField
                        id="order-phone"
                        label={orderCopy.phoneLabel}
                        placeholder={orderCopy.phonePlaceholder}
                        value={phone}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={20}
                        enterKeyHint="send"
                        error={errors.phone}
                        onChange={(value) => {
                          setPhone(value);
                          clearError("phone");
                        }}
                      />
                    </div>
                  </div>
                  <label className="gift-check" htmlFor="order-gift">
                    <input
                      id="order-gift"
                      type="checkbox"
                      checked={gift}
                      onChange={(event) => setGift(event.target.checked)}
                    />
                    {orderCopy.giftLabel}
                  </label>
                  {gift ? (
                    <div className="max-w-lg">
                      <label htmlFor="order-gift-note" className="block text-sm font-semibold">
                        {orderCopy.giftNoteLabel}
                      </label>
                      <textarea
                        id="order-gift-note"
                        className="field mt-2 min-h-28"
                        value={giftNote}
                        maxLength={240}
                        placeholder={orderCopy.giftNotePlaceholder}
                        onChange={(event) => setGiftNote(event.target.value)}
                      />
                      <p className="mt-2 text-sm text-muted">{orderCopy.giftNoteHint}</p>
                    </div>
                  ) : null}
                  <p className="text-sm leading-relaxed text-muted">{orderCopy.photoNote}</p>
                </>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {step > 0 ? (
                <button type="button" className="btn btn-ghost w-full sm:w-auto" onClick={() => goTo(step - 1)}>
                  {orderCopy.back}
                </button>
              ) : (
                <span className="hidden sm:block" />
              )}
              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                {step < 2 ? (
                  orderCopy.next
                ) : (
                  <>
                    <WhatsAppIcon />
                    {orderCopy.submit}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
    </div>
  );
}
