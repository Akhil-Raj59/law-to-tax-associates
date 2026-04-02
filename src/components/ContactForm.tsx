"use client";

import React, { useState } from "react";
import { PrimaryButton } from "./PrimaryButton";

export const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="bg-gray-50 dark:bg-zinc-900 p-12 rounded-sm text-center flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-500">
        <div className="h-16 w-16 bg-gray-900 dark:bg-zinc-100 rounded-full flex items-center justify-center">
          <svg className="h-8 w-8 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Enquiry Received</h3>
            <p className="text-gray-600 dark:text-zinc-400">Thank you for reaching out. Our legal team will contact you shortly.</p>
        </div>
        <button 
          onClick={() => setStatus("idle")}
          className="text-sm font-bold uppercase tracking-widest text-gray-900 dark:text-zinc-50 border-b-2 border-gray-900 dark:border-zinc-50 pb-1 hover:opacity-70 transition-all"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name</label>
          <input
            required
            type="text"
            id="name"
            placeholder="Pritesh Kumar"
            className="bg-transparent border-b-2 border-gray-200 dark:border-zinc-800 py-4 focus:border-gray-900 dark:focus:border-zinc-100 outline-none transition-colors text-gray-900 dark:text-zinc-50 placeholder:text-gray-300"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</label>
          <input
            required
            type="email"
            id="email"
            placeholder="name@example.com"
            className="bg-transparent border-b-2 border-gray-200 dark:border-zinc-800 py-4 focus:border-gray-900 dark:focus:border-zinc-100 outline-none transition-colors text-gray-900 dark:text-zinc-50 placeholder:text-gray-300"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
          <input
            required
            type="tel"
            id="phone"
            placeholder="+91 88049 48754"
            className="bg-transparent border-b-2 border-gray-200 dark:border-zinc-800 py-4 focus:border-gray-900 dark:focus:border-zinc-100 outline-none transition-colors text-gray-900 dark:text-zinc-50 placeholder:text-gray-300"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Service Category</label>
          <select 
            id="subject"
            className="bg-transparent border-b-2 border-gray-200 dark:border-zinc-800 py-4 focus:border-gray-900 dark:focus:border-zinc-100 outline-none transition-colors text-gray-900 dark:text-zinc-50 appearance-none"
          >
            <option value="tax">Tax Consultation</option>
            <option value="legal">Legal Litigation</option>
            <option value="gst">GST Registration</option>
            <option value="corporate">Corporate Compliance</option>
            <option value="other">General Inquiry</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Message / Case Brief</label>
        <textarea
          required
          id="message"
          rows={4}
          placeholder="Briefly describe your legal or tax requirement..."
          className="bg-transparent border-b-2 border-gray-200 dark:border-zinc-800 py-4 focus:border-gray-900 dark:focus:border-zinc-100 outline-none transition-colors text-gray-900 dark:text-zinc-50 placeholder:text-gray-300 resize-none"
        ></textarea>
      </div>

      <PrimaryButton 
        type="submit" 
        disabled={status === "sending"}
        className="mt-4 disabled:opacity-50"
      >
        {status === "sending" ? "Processing..." : "Submit Confidential Enquiry"}
      </PrimaryButton>
      
      <p className="text-[10px] text-gray-400 dark:text-zinc-600 mt-4 leading-relaxed italic">
        * By submitting this form, you acknowledge that this does not create an attorney-client relationship. All communications are confidential under professional standards.
      </p>
    </form>
  );
};
