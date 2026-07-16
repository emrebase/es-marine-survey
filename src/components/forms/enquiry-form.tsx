"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import Script from "next/script";
import type { BaseSyntheticEvent } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { siteConfig } from "@/config/site";
import { enquirySubmissionSchema, type FieldErrors } from "@/lib/validation/enquiry";

type EnquiryFormValues = z.input<typeof enquirySubmissionSchema>;

type EnquiryFormProps = {
  sourcePath: string;
  heading?: string;
};

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-700">
      {errors[0]}
    </p>
  );
}

export function EnquiryForm({ sourcePath, heading = "Request a Marine Survey" }: EnquiryFormProps) {
  const safeId = sourcePath.replace(/[^a-z0-9]/gi, "-").replace(/^-+|-+$/g, "") || "home";
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySubmissionSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      vesselOrImo: "",
      portLocation: "",
      surveyDate: "",
      surveyType: "" as EnquiryFormValues["surveyType"],
      projectDetails: "",
      message: "",
      privacyConsent: false,
      sourcePath,
      website: "",
    },
  });

  const serverErrors = Object.values(errors)
    .map((error) => error?.message)
    .filter(Boolean) as string[];

  async function onSubmit(values: EnquiryFormValues, event?: BaseSyntheticEvent) {
    setFormMessage(null);
    const form = event?.currentTarget instanceof HTMLFormElement ? event.currentTarget : undefined;
    const data = new FormData(form);
    const turnstileToken =
      String(data.get("turnstileToken") ?? "") || String(data.get("cf-turnstile-response") ?? "");

    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...values,
        sourcePath,
        turnstileToken,
      }),
    });

    const payload = (await response.json()) as {
      ok: boolean;
      message?: string;
      fieldErrors?: FieldErrors;
      redirectTo?: string;
    };

    if (response.ok && payload.ok && payload.redirectTo) {
      window.location.assign(payload.redirectTo);
      return;
    }

    if (payload.fieldErrors) {
      for (const [field, messages] of Object.entries(payload.fieldErrors)) {
        if (messages?.[0]) {
          setError(field as keyof EnquiryFormValues, { type: "server", message: messages[0] });
        }
      }
    }

    setFormMessage(
      payload.message ?? "The enquiry could not be sent. Please review the form and try again.",
    );
  }

  return (
    <form
      action="/api/enquiries"
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="relative overflow-hidden rounded-lg border border-border-gray bg-white p-6 shadow-xl shadow-navy/10 sm:p-8 lg:p-9"
    >
      {turnstileSiteKey ? (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      ) : null}

      <div
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-maritime via-safety-orange to-navy"
        aria-hidden="true"
      />

      <div>
        <h2 className="text-3xl font-semibold text-navy">{heading}</h2>
        <p className="mt-4 text-base leading-7 text-mid-gray">
          Your details will only be used to review and respond to this enquiry.
        </p>
      </div>

      {(serverErrors.length > 0 || formMessage) && (
        <div
          className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
          tabIndex={-1}
        >
          <p className="font-semibold">{formMessage ?? "Please review the highlighted fields."}</p>
          {serverErrors.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {serverErrors.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      )}

      <input type="hidden" {...register("sourcePath")} value={sourcePath} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${safeId}-website`}>Website</label>
        <input
          id={`${safeId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-fullName`}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${safeId}-fullName`}
            className="field-base mt-2"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${safeId}-fullName-error` : undefined}
            {...register("fullName")}
          />
          <FieldError
            id={`${safeId}-fullName-error`}
            errors={errors.fullName?.message ? [errors.fullName.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-company`}>
            Company <span className="font-normal text-mid-gray">(optional)</span>
          </label>
          <input
            id={`${safeId}-company`}
            className="field-base mt-2"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${safeId}-company-error` : undefined}
            {...register("company")}
          />
          <FieldError
            id={`${safeId}-company-error`}
            errors={errors.company?.message ? [errors.company.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-email`}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${safeId}-email`}
            className="field-base mt-2"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${safeId}-email-error` : undefined}
            {...register("email")}
          />
          <FieldError
            id={`${safeId}-email-error`}
            errors={errors.email?.message ? [errors.email.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-phone`}>
            Phone / WhatsApp <span className="font-normal text-mid-gray">(optional)</span>
          </label>
          <input
            id={`${safeId}-phone`}
            className="field-base mt-2"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${safeId}-phone-error` : undefined}
            {...register("phone")}
          />
          <FieldError
            id={`${safeId}-phone-error`}
            errors={errors.phone?.message ? [errors.phone.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-vesselOrImo`}>
            Vessel name or IMO number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${safeId}-vesselOrImo`}
            className="field-base mt-2"
            type="text"
            aria-required="true"
            aria-invalid={Boolean(errors.vesselOrImo)}
            aria-describedby={errors.vesselOrImo ? `${safeId}-vesselOrImo-error` : undefined}
            {...register("vesselOrImo")}
          />
          <FieldError
            id={`${safeId}-vesselOrImo-error`}
            errors={errors.vesselOrImo?.message ? [errors.vesselOrImo.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-portLocation`}>
            Port or location <span className="font-normal text-mid-gray">(optional)</span>
          </label>
          <input
            id={`${safeId}-portLocation`}
            className="field-base mt-2"
            type="text"
            aria-invalid={Boolean(errors.portLocation)}
            aria-describedby={errors.portLocation ? `${safeId}-portLocation-error` : undefined}
            {...register("portLocation")}
          />
          <FieldError
            id={`${safeId}-portLocation-error`}
            errors={errors.portLocation?.message ? [errors.portLocation.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-surveyDate`}>
            Preferred date of survey <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${safeId}-surveyDate`}
            className="field-base mt-2"
            type="date"
            aria-required="true"
            aria-invalid={Boolean(errors.surveyDate)}
            aria-describedby={`${safeId}-date-help ${errors.surveyDate ? `${safeId}-surveyDate-error` : ""}`}
            {...register("surveyDate")}
          />
          <p id={`${safeId}-date-help`} className="mt-2 text-sm text-mid-gray">
            Use the preferred attendance date. Scope and availability are confirmed before
            attendance.
          </p>
          <FieldError
            id={`${safeId}-surveyDate-error`}
            errors={errors.surveyDate?.message ? [errors.surveyDate.message] : undefined}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-surveyType`}>
            Type of survey <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${safeId}-surveyType`}
            className="field-base mt-2"
            aria-required="true"
            aria-invalid={Boolean(errors.surveyType)}
            aria-describedby={errors.surveyType ? `${safeId}-surveyType-error` : undefined}
            {...register("surveyType")}
          >
            <option value="">Select a survey type</option>
            {siteConfig.surveyTypes.map((surveyType) => (
              <option key={surveyType} value={surveyType}>
                {surveyType}
              </option>
            ))}
          </select>
          <FieldError
            id={`${safeId}-surveyType-error`}
            errors={errors.surveyType?.message ? [errors.surveyType.message] : undefined}
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-projectDetails`}>
            Vessel / project details <span className="font-normal text-mid-gray">(optional)</span>
          </label>
          <textarea
            id={`${safeId}-projectDetails`}
            className="field-base mt-2 min-h-32 resize-y"
            aria-invalid={Boolean(errors.projectDetails)}
            aria-describedby={errors.projectDetails ? `${safeId}-projectDetails-error` : undefined}
            {...register("projectDetails")}
          />
          <FieldError
            id={`${safeId}-projectDetails-error`}
            errors={errors.projectDetails?.message ? [errors.projectDetails.message] : undefined}
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-navy" htmlFor={`${safeId}-message`}>
            Additional message <span className="font-normal text-mid-gray">(optional)</span>
          </label>
          <textarea
            id={`${safeId}-message`}
            className="field-base mt-2 min-h-28 resize-y"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${safeId}-message-error` : undefined}
            {...register("message")}
          />
          <FieldError
            id={`${safeId}-message-error`}
            errors={errors.message?.message ? [errors.message.message] : undefined}
          />
        </div>
      </div>

      {turnstileSiteKey ? (
        <div className="mt-6">
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
          <input type="hidden" name="turnstileToken" />
        </div>
      ) : null}

      <div className="mt-6 rounded-lg border border-border-gray bg-light-gray p-4">
        <label className="flex items-start gap-3 text-sm text-navy">
          <input
            className="mt-1 h-5 w-5 rounded border-border-gray text-maritime focus:ring-maritime"
            type="checkbox"
            aria-required="true"
            aria-invalid={Boolean(errors.privacyConsent)}
            aria-describedby={errors.privacyConsent ? `${safeId}-privacyConsent-error` : undefined}
            {...register("privacyConsent")}
          />
          <span>
            I agree that ESMARINE may use these details to review and respond to this enquiry.{" "}
            <a className="focus-ring rounded-sm underline hover:text-maritime" href="/privacy">
              Privacy notice
            </a>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError
          id={`${safeId}-privacyConsent-error`}
          errors={errors.privacyConsent?.message ? [errors.privacyConsent.message] : undefined}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base leading-7 text-mid-gray">
          No obligation. Scope and availability are confirmed before attendance.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-ring inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-maritime/80 bg-[linear-gradient(135deg,var(--color-maritime)_0%,var(--color-navy)_100%)] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-maritime/20 transition hover:-translate-y-0.5 hover:border-safety-orange/70 hover:shadow-xl hover:shadow-navy/20 disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              {siteConfig.ctas.requestQuote}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
