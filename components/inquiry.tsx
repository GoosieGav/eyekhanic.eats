"use client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Inquiry } from "@/lib/types";
import { useDemo } from "@/lib/store";
import { instagram } from "@/lib/events";
import { Photo } from "./photo";
import { Flower } from "./art";
const topics = [
  "General question",
  "Venue partnership",
  "Restaurant collaboration",
  "Creative collaboration",
  "Community event",
  "Brand partnership",
  "Private gathering inquiry",
];
export function InquiryForm({
  collaborate = false,
}: {
  collaborate?: boolean;
}) {
  const { update } = useDemo(),
    [done, set] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<Omit<Inquiry, "id">>({
    defaultValues: { type: topics[collaborate ? 1 : 0] },
  });
  // Hidden fields are excluded from general questions.
  const planning = useWatch({ control, name: "type" }) !== topics[0];
  return (
    <div className="wrap section inquiries">
      <div>
        <h1 className="page-title">
          {collaborate ? "Let’s make a gathering." : "Get in touch"}
        </h1>
        <p className="lead">
          {collaborate
            ? "Have a venue in mind or an idea for a pop-up? Sketch it out here."
            : "Questions about the table, the food or a future gathering? Reach EyeKhanic Eats on Instagram."}
        </p>
        <a className="text-link" href={instagram}>
          @eyekhanic.eats <ArrowUpRight size={18} />
        </a>
        <div className="still">
          <Photo name={collaborate ? "pottery" : "chai"} priority />
        </div>
      </div>
      {done ? (
        <section role="status">
          <Flower />
          <h2>In the demo inbox.</h2>
          <p>Your note is saved in this browser. No message was sent.</p>
          <button
            className="btn"
            onClick={() => {
              reset();
              set(false);
            }}
          >
            Write another note
          </button>
        </section>
      ) : (
        <form
          method="post"
          noValidate
          onSubmit={handleSubmit((values) => {
            const optional = (v?: string) => (planning ? v?.trim() || "" : "");
            const item: Inquiry = {
              organization: optional(values.organization),
              date: optional(values.date),
              location: optional(values.location),
              attendance: optional(values.attendance),
              type: values.type,
              name: values.name.trim(),
              email: values.email.trim(),
              message: values.message.trim(),
              id: crypto.randomUUID(),
            };
            update((d) => ({ ...d, inquiries: [item, ...d.inquiries] }));
            set(true);
          })}
        >
          <p>Demo only. Use fictional details. Nothing is sent.</p>
          <label>
            What’s on your mind?
            <select {...register("type")}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <div className="form-pair">
            <label>
              Name
              <input
                aria-label="Name"
                autoComplete="off"
                maxLength={80}
                {...register("name", {
                  validate: (v) =>
                    v.trim().length > 0 || "Enter a sample name.",
                })}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <span role="alert" id="name-error">
                  {errors.name.message}
                </span>
              )}
            </label>
            <label>
              Email
              <input
                aria-label="Email"
                type="email"
                autoComplete="off"
                spellCheck={false}
                maxLength={180}
                {...register("email", {
                  validate: (v) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ||
                    "Enter a complete sample email.",
                })}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span role="alert" id="email-error">
                  {errors.email.message}
                </span>
              )}
            </label>
          </div>
          {planning && (
            <fieldset>
              <legend>Event details (optional)</legend>
              <div className="form-pair">
                <label>
                  Organization
                  <input maxLength={100} {...register("organization")} />
                </label>
                <label>
                  Location
                  <input maxLength={100} {...register("location")} />
                </label>
                <label>
                  Preferred date
                  <input type="date" {...register("date")} />
                </label>
                <label>
                  Expected guests
                  <input
                    type="number"
                    inputMode="numeric"
                    {...register("attendance", {
                      validate: (v) =>
                        !planning ||
                        !v ||
                        /^[1-9]\d{0,4}$/.test(v) ||
                        "Choose 1 to 99,999 guests.",
                    })}
                    aria-invalid={!!errors.attendance}
                    aria-describedby={
                      errors.attendance ? "attendance-error" : undefined
                    }
                  />
                  {errors.attendance && (
                    <span role="alert" id="attendance-error">
                      {errors.attendance.message}
                    </span>
                  )}
                </label>
              </div>
            </fieldset>
          )}
          <label>
            {planning ? "Tell us about your idea" : "Your question"}
            <textarea
              rows={4}
              maxLength={1500}
              {...register("message", {
                validate: (v) =>
                  v.trim().length >= 5 || "Write at least five characters.",
              })}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <span role="alert" id="message-error">
                {errors.message.message}
              </span>
            )}
          </label>
          <button className="btn">
            Submit demo inquiry <ArrowRight size={18} />
          </button>
        </form>
      )}
    </div>
  );
}
