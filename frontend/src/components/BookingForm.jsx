import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api, formatApiErrorDetail } from "@/lib/api";

const SERVICES = [
  "General Check-up",
  "Teeth Cleaning",
  "Root Canal",
  "Tooth Extraction",
  "Dental Implants",
  "Braces / Orthodontics",
  "Teeth Whitening",
  "Pediatric Dentistry",
  "Crown & Bridge",
  "Other",
];

const TIME_SLOTS = [
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setService("");
    setDate(null);
    setTime("");
    setMessage("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !service || !date || !time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/appointments", {
        name,
        phone,
        email: email || null,
        service,
        preferred_date: format(date, "yyyy-MM-dd"),
        preferred_time: time,
        message,
      });
      toast.success("Appointment request received! We will call you to confirm.");
      reset();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full bg-beige-light border border-bone rounded-xl px-4 py-3 text-ink placeholder:text-stone/60 focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition";

  return (
    <form onSubmit={submit} className="space-y-5" data-testid="booking-form">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
            Full Name *
          </label>
          <input
            data-testid="booking-name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ramesh Kumar"
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
            Phone *
          </label>
          <input
            data-testid="booking-phone-input"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
          Email (optional)
        </label>
        <input
          data-testid="booking-email-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputCls}
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
          Service *
        </label>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger
            data-testid="booking-service-trigger"
            className="w-full bg-beige-light border-bone rounded-xl h-12 px-4 text-ink focus:ring-2 focus:ring-sage/40"
          >
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((s) => (
              <SelectItem
                key={s}
                value={s}
                data-testid={`booking-service-option-${s.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
            Preferred Date *
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                data-testid="booking-date-trigger"
                className={`${inputCls} flex items-center justify-between text-left`}
              >
                <span className={date ? "text-ink" : "text-stone/60"}>
                  {date ? format(date, "PPP") : "Pick a date"}
                </span>
                <CalendarIcon className="w-4 h-4 text-sage" strokeWidth={1.5} />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
            Preferred Time *
          </label>
          <Select value={time} onValueChange={setTime}>
            <SelectTrigger
              data-testid="booking-time-trigger"
              className="w-full bg-beige-light border-bone rounded-xl h-12 px-4 text-ink focus:ring-2 focus:ring-sage/40"
            >
              <SelectValue placeholder="Pick a time slot" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((t) => (
                <SelectItem
                  key={t}
                  value={t}
                  data-testid={`booking-time-option-${t.replace(/[:\s]/g, "-")}`}
                >
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
          Message (optional)
        </label>
        <textarea
          data-testid="booking-message-input"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Anything we should know about your concern?"
          className={`${inputCls} resize-none`}
        />
      </div>

      <button
        data-testid="booking-form-submit"
        disabled={submitting}
        type="submit"
        className="w-full rounded-full bg-sage hover:bg-sage-dark text-beige-light px-8 py-4 font-medium tracking-wide disabled:opacity-60 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {submitting ? "Sending..." : "Request Appointment"}
      </button>

      <p className="text-xs text-stone text-center">
        We confirm all appointments via call within 24 hours.
      </p>
    </form>
  );
}
