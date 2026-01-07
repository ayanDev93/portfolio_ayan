"use client";

import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import Input from "./Input";
import TextArea from "./TextArea";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("✅ Message sent successfully!");
      formRef.current?.reset();
    } catch {
      setStatus("❌ Failed to send. Try again.");
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={sendEmail}
      className="bg-white/5 p-8 rounded-xl border border-white/10 max-w-xl"
    >
      <Input label="Name" name="name" required />
      <Input label="Email" name="email" type="email" required />

      <div className="mt-4">
        <label className="text-sm text-slate-400">Service</label>
        <select
          name="service"
          required
          className="w-full mt-2 bg-white/5 border border-white/10 rounded px-4 py-2"
        >
          <option value="">Select a service</option>
          <option>React Web Development</option>
          <option>React Native Mobile App</option>
          <option>Mobile App Development</option>
          <option>Unity Game Development</option>
          <option>Business Content Writing</option>
          <option>Tech Solutions & Consulting</option>
        </select>
      </div>

      <div className="mt-4">
        <TextArea label="Message" name="message" required />
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-indigo-600 py-3 rounded font-semibold"
      >
        Send Message
      </button>

      {status && <p className="mt-4 text-center text-sm">{status}</p>}
    </form>
  );
}
