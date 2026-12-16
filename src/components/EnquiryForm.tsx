'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Mail, Send } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/site';
import { captureAttribution, trackEvent } from '@/lib/analytics';
import { SERVICE_OFFERINGS } from '@/data/services';

interface EnquiryFormProps {
  defaultService?: string;
  id?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICE_OFFERINGS.map((s) => s.enquiryLabel),
  'Multiple Services / General Enquiry',
];

const BUDGET_OPTIONS = [
  'Under ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹7,50,000',
  '₹7,50,000+',
  'Not decided yet',
];

export default function EnquiryForm({ defaultService = '', id = 'project-enquiry-form' }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [goal, setGoal] = useState('');
  const [budget, setBudget] = useState('');
  const [startDate, setStartDate] = useState('');
  const [consent, setConsent] = useState(true);

  const [hasStarted, setHasStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleFirstInteraction = () => {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent('project_form_start', {
        service_selected: service || undefined,
      });
    }
  };

  const buildBriefText = () => {
    const attribution = captureAttribution();
    return [
      `Name: ${name}`,
      `Company / Organisation: ${company}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || 'Not provided'}`,
      `Service Required: ${service}`,
      `Goal / Challenge: ${goal}`,
      `Approximate Budget: ${budget || 'Not specified'}`,
      `Expected Start Date: ${startDate || 'Flexible'}`,
      `Source Page: ${attribution.current_page}`,
      attribution.utm_source ? `UTM Source: ${attribution.utm_source}` : '',
      attribution.utm_campaign ? `UTM Campaign: ${attribution.utm_campaign}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !company.trim() || !email.trim() || !service.trim() || !goal.trim()) {
      setErrorMsg('Please complete all required fields marked with *.');
      return;
    }

    setIsSubmitting(true);
    const attribution = captureAttribution();

    const payload = {
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: service.trim(),
      goal: goal.trim(),
      budget: budget.trim(),
      startDate: startDate.trim(),
      consent,
      attribution,
      submittedAt: new Date().toISOString(),
    };

    const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error('Submission endpoint returned an error');
        }
      }

      trackEvent('project_form_submit', {
        service_selected: service,
        budget: budget || 'unspecified',
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'We could not reach the automated inbox right now. Please use the WhatsApp or Email buttons below to send your brief directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    const brief = encodeURIComponent(buildBriefText());
    const emailHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      `Project Enquiry: ${service} — ${company}`
    )}&body=${brief}`;
    const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${brief}`;

    return (
      <div
        id={id}
        className="w-full rounded-3xl border border-accent/30 bg-surface p-7 sm:p-10 flex flex-col gap-5 text-left shadow-xl"
      >
        <div className="inline-flex items-center gap-2 text-accent">
          <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest">
            Brief Received
          </span>
        </div>

        <h3 className="font-satoshi font-black text-2xl sm:text-3xl text-foreground">
          Thanks for contacting PROSMACK. A team member will review your brief and get back to you.
        </h3>

        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          Need an immediate conversation with our Chennai team? You can also share this same brief directly via WhatsApp or email:
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('contact_click', { method: 'whatsapp_post_submit' })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Brief on WhatsApp</span>
          </a>
          <a
            href={emailHref}
            onClick={() => trackEvent('contact_click', { method: 'email_post_submit' })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-foreground/20 bg-background text-foreground text-xs font-bold uppercase tracking-wider"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-4 py-3 text-xs font-semibold text-secondary hover:text-foreground cursor-pointer"
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      onFocus={handleFirstInteraction}
      noValidate
      className="w-full rounded-3xl border border-foreground/15 bg-surface p-6 sm:p-9 flex flex-col gap-5 text-left shadow-xl"
    >
      <div className="flex flex-col gap-1.5 pb-2 border-b border-foreground/10">
        <h3 className="font-satoshi font-black text-xl sm:text-2xl text-foreground">
          Project Enquiry Form
        </h3>
        <p className="text-xs sm:text-sm text-secondary">
          Fields marked with <span className="text-accent font-bold">*</span> help us route your brief to the right person.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-xs sm:text-sm text-foreground"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>
            Name <span className="text-accent">*</span>
          </span>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>
            Company / organisation <span className="text-accent">*</span>
          </span>
          <input
            type="text"
            name="company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Business or organisation name"
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>
            Email <span className="text-accent">*</span>
          </span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>Phone / WhatsApp (Optional)</span>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="sm:col-span-1 flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>
            Service required <span className="text-accent">*</span>
          </span>
          <select
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground"
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>Approximate budget (Optional)</span>
          <select
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground"
          >
            <option value="">Select range</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
          <span>Expected start date (Optional)</span>
          <input
            type="text"
            name="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            placeholder="e.g. Next month / Q1"
            className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-xs font-semibold text-foreground">
        <span>
          What are you trying to achieve? <span className="text-accent">*</span>
        </span>
        <textarea
          name="goal"
          required
          rows={4}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Tell us what you are planning, where you are stuck, or what outcome you want to achieve..."
          className="w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-secondary/60 resize-y"
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs text-secondary cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[var(--accent)]"
        />
        <span>
          I agree to PROSMACK using these details to respond to my project enquiry.
        </span>
      </label>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent hover:bg-accent/90 disabled:opacity-60 text-white font-satoshi font-bold text-sm uppercase tracking-wider transition-all cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{isSubmitting ? 'Submitting Brief...' : 'Tell us about your project'}</span>
        </button>

        <span className="text-xs text-secondary">
          Reviewed directly by our Chennai team.
        </span>
      </div>
    </form>
  );
}
