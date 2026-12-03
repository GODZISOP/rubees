"use client";

import React, { useState } from "react";
import { Mail, Phone, Send, CheckCircle2, User, MapPin } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function ContactSection() {
  const { config } = useSiteConfig();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "Wholesale / Retail Inquiry",
    message: "",
  });

  const companyName = config.companyName || "AKR RUBIS LLC";
  const ownerName = config.ownerFullName || config.ownerName || "AKR RUBIS Management";
  const email = config.email || "info@akrubisllc.com";
  const phone = config.phonePrimary || "+1 (555) 234-8910";
  const phoneTel = config.phonePrimaryTel || "+15552348910";
  const fullAddress =
    config.address?.full || "100 RUBIS PLAZA, SUITE 400, MIAMI, FL 33131";
  const jurisdiction = config.address?.jurisdiction || "Registered US LLC • Wholesale & E-Commerce";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recipientEmail: email,
          companyName,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.error || "Unable to send inquiry right now. Please try again.");
        return;
      }
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        inquiryType: "Wholesale / Retail Inquiry",
        message: "",
      });
    } catch {
      setSubmitError("Network error while sending inquiry. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Direct Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] text-[11px] font-semibold uppercase tracking-wider mb-3">
              {config.contact?.sectionTag || "B2B & SUPPLIER CONTACT"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#141414] tracking-tight">
              Partner With {companyName}
            </h2>
            <p className="mt-3 text-sm text-[#5C5958] leading-relaxed">
              {config.contact?.tagline ||
                `Reach out to ${companyName} for product inquiries, wholesale orders, and brand partnerships.`}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#5C5958]">
                  {config.contact?.labels?.management || "Contact Person"}
                </div>
                <div className="text-sm font-semibold text-[#141414]">{ownerName}</div>
              </div>
            </div>

            <a href={`mailto:${email}`} className="flex items-center gap-3.5 group">
              <div className="w-10 h-10 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] flex items-center justify-center flex-shrink-0 group-hover:bg-[#9B0F23] group-hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#5C5958]">
                  {config.contact?.labels?.email || "Direct Email"}
                </div>
                <div className="text-sm font-semibold text-[#141414] break-all">{email}</div>
              </div>
            </a>

            <a href={`tel:${phoneTel}`} className="flex items-center gap-3.5 group">
              <div className="w-10 h-10 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] flex items-center justify-center flex-shrink-0 group-hover:bg-[#9B0F23] group-hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#5C5958]">
                  {config.contact?.labels?.phone || "Direct Phone"}
                </div>
                <div className="text-sm font-semibold text-[#141414]">{phone}</div>
              </div>
            </a>

            <div className="flex items-start gap-3.5 pt-2 border-t border-[#141414]/10">
              <div className="w-10 h-10 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#5C5958]">
                  Principal &amp; Mailing Address
                </div>
                <div className="text-sm font-semibold text-[#141414] leading-snug">
                  {fullAddress}
                </div>
                <div className="text-[11px] text-[#5C5958] mt-1">
                  {jurisdiction}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-[#F3F2F0] border border-[#141414]/6">
          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#9B0F23]/10 text-[#9B0F23] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-semibold text-[#141414]">Inquiry Received</h3>
              <p className="text-sm text-[#5C5958] max-w-md mt-2 leading-relaxed">
                {config.contact?.formSuccess ||
                  `Thank you for contacting ${companyName}. Our team will respond shortly.`}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] text-white text-xs font-semibold transition-colors"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-[#141414]">
                  {config.contact?.formTitle || "Brand & Distributor Inquiry Form"}
                </h3>
                <p className="text-xs text-[#5C5958] mt-1">
                  {config.contact?.formSubtitle ||
                    "Fill in your details below and our team will get back to you."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#141414] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#141414]/12 text-sm text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#141414] mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#141414]/12 text-sm text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#141414] mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#141414]/12 text-sm text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#141414] mb-1">Company / Brand *</label>
                  <input
                    type="text"
                    required
                    placeholder="Company name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#141414]/12 text-sm text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#141414] mb-1">Message</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#141414]/12 text-sm text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
                />
              </div>

              {submitError && (
                <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? "Sending..." : "Submit Inquiry"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
