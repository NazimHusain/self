import { useId, useState, type FormEvent } from "react";

import { profile } from "@/lib/portfolio-data";

type ContactFormProps = {
  variant?: "home" | "direct";
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = { name: "", email: "", phone: "", message: "" };

export function ContactForm({ variant = "home" }: ContactFormProps) {
  const [form, setForm] = useState(initialState);
  const [prepared, setPrepared] = useState(false);
  const id = useId();
  const direct = variant === "direct";

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setPrepared(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\n\nMessage:\n${form.message}`,
    );
    setPrepared(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  if (direct) {
    return (
      <form className="my-4" onSubmit={submit}>
        <label className="font-rubik text-lg" htmlFor="direct-name">Name:</label>
        <input
          id="direct-name"
          className="direct-input"
          name="name"
          placeholder="Your Name"
          type="text"
          autoComplete="name"
          required
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
        />
        <label className="font-rubik text-lg" htmlFor={`${id}-email`}>Email:</label>
        <input
          id={`${id}-email`}
          className="direct-input mb-4"
          name="email"
          placeholder="Your Email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
        />
        <label className="font-rubik text-lg" htmlFor={`${id}-phone`}>Phone:</label>
        <input
          id={`${id}-phone`}
          className="direct-input mb-4"
          name="phone"
          placeholder="Your Number"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
        <label className="font-rubik text-lg" htmlFor={`${id}-message`}>Message:</label>
        <textarea
          id={`${id}-message`}
          className="direct-input"
          name="message"
          placeholder="Write a Message..."
          rows={5}
          required
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
        />
        <button className="my-2 rounded-md bg-mobile px-3 py-1.5 font-bold text-on-dark transition-colors hover:bg-gold-dark" type="submit">
          Send Message
        </button>
        {prepared && <p role="status" className="mt-3 text-sm">Your email app should open with this message ready to send.</p>}
      </form>
    );
  }

  return (
    <form className="mx-auto max-w-[800px]" onSubmit={submit}>
      <div className="form-field" data-filled={Boolean(form.name)}>
        <label htmlFor={`${id}-name`}>Full Name</label>
        <input
          id={`${id}-name`}
          type="text"
          autoComplete="name"
          required
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
        />
      </div>
      <div className="form-field" data-filled={Boolean(form.email)}>
        <label htmlFor={`${id}-email`}>Email</label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
        />
      </div>
      <div className="form-field" data-filled={Boolean(form.phone)}>
        <label htmlFor={`${id}-phone`}>Phone Number</label>
        <input
          id={`${id}-phone`}
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
      </div>
      <div className="my-4">
        <label className="sr-only" htmlFor={`${id}-message`}>Message</label>
        <textarea
          id={`${id}-message`}
          className="min-h-28 w-full rounded border border-heading/50 bg-card p-3 font-montserrat outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Please write your message..."
          rows={4}
          required
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </div>
      <button className="mui-button w-full" type="submit">Submit</button>
      {prepared && <p role="status" className="mt-3 text-center text-sm">Your email app should open with this message ready to send.</p>}
    </form>
  );
}
