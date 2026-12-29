"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Users,
} from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import {
  reservationSchema,
  type ReservationFormValues,
} from "@/lib/validation";
import {
  buildReservationWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-controls";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const { reservation } = restaurantConfig;
  const [minDate, setMinDate] = useState<string>("");
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: reservation.timeSlots[5] ?? "8:00 PM",
      guests: 2,
      specialRequests: "",
    },
  });

  useEffect(() => {
    const today = getTodayIso();
    setMinDate(today);
    setValue("date", today);
  }, [setValue]);

  const onSubmit = (data: ReservationFormValues) => {
    const message = buildReservationWhatsAppMessage(data);
    const url = buildWhatsAppUrl(message);
    setSubmittedPayload({ message, url });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservations"
      className="relative bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={reservation.eyebrow}
              title={reservation.title}
              description={reservation.subtitle}
              align="left"
            />

            <Reveal delay={0.12} className="mt-8 space-y-5">
              <div className="rounded-sm border border-accent/35 bg-accent/10 p-4 text-xs leading-relaxed text-foreground/90">
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <p>{reservation.disclaimer}</p>
                </div>
              </div>

              <div className="space-y-4 border-t border-border-subtle pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-foreground">Service Hours</p>
                    {restaurantConfig.openingHours.map((slot) => (
                      <p key={slot.days} className="text-muted">
                        {slot.days}: {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-foreground">
                      Group & Private Dining
                    </p>
                    <p className="text-muted">
                      Hosting 10+ guests or an anniversary? Mention it in
                      special requests for curated seating.
                    </p>
                  </div>
                </div>

                {reservation.parkingNote && (
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      className="mt-0.5 h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-foreground">
                        Good to Know
                      </p>
                      <p className="text-muted">
                        {reservation.parkingNote}
                        {reservation.dressCode
                          ? ` • Dress Code: ${reservation.dressCode}`
                          : ""}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Reservation Form */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="rounded-sm border border-border-subtle bg-surface p-6 shadow-2xl sm:p-8 lg:p-10">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="res-name">Full Name *</Label>
                    <Input
                      id="res-name"
                      type="text"
                      placeholder="e.g. Aarav Sharma"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="res-phone">Phone Number *</Label>
                    <Input
                      id="res-phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="res-email">Email Address (Optional)</Label>
                  <Input
                    id="res-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="res-date">Date *</Label>
                    <Input
                      id="res-date"
                      type="date"
                      min={minDate || undefined}
                      aria-invalid={!!errors.date}
                      {...register("date")}
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                        {errors.date.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="res-time">Preferred Time *</Label>
                    <Select
                      id="res-time"
                      aria-invalid={!!errors.time}
                      {...register("time")}
                    >
                      {reservation.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </Select>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                        {errors.time.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="res-guests">Guests *</Label>
                    <Select
                      id="res-guests"
                      aria-invalid={!!errors.guests}
                      {...register("guests", { valueAsNumber: true })}
                    >
                      {reservation.guestOptions.map((count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </Select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                        {errors.guests.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="res-requests">
                    Special Requests (Optional)
                  </Label>
                  <Textarea
                    id="res-requests"
                    placeholder="Allergies, high chair, anniversary cake, window seating, vegetarian-only table..."
                    {...register("specialRequests")}
                  />
                  {errors.specialRequests && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F2A19C]">
                      {errors.specialRequests.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="whatsapp"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Request Reservation via WhatsApp
                </Button>

                <p className="text-center text-[11px] text-muted">
                  A prefilled WhatsApp message opens automatically — no online
                  payment required.
                </p>
              </form>

              {/* Confirmation / Fallback Preview */}
              {submittedPayload && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#2E9E62]/45 bg-[#2E9E62]/10 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#63C78F]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg font-medium text-foreground">
                        Reservation request prepared
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-foreground/80">
                        Your table is{" "}
                        <strong className="text-foreground">
                          not yet confirmed
                        </strong>{" "}
                        until our team responds on WhatsApp. If WhatsApp did not
                        open automatically, use the button below.
                      </p>
                      <pre className="mt-3 whitespace-pre-wrap rounded-sm border border-border-subtle bg-background/80 p-3 font-sans text-xs leading-relaxed text-muted">
                        {submittedPayload.message}
                      </pre>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={submittedPayload.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="whatsapp" size="sm">
                            Open WhatsApp
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Button>
                        </a>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSubmittedPayload(null);
                            reset();
                          }}
                        >
                          Make another request
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
