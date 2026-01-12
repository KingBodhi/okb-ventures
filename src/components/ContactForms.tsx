"use client";

import { useState } from "react";

type FormType = "founder" | "investor" | "general";

interface FormState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

export default function ContactForms() {
  const [activeForm, setActiveForm] = useState<FormType>("founder");
  const [formState, setFormState] = useState<FormState>({
    loading: false,
    success: false,
    error: null,
  });

  const resetFormState = () => {
    setFormState({ loading: false, success: false, error: null });
  };

  const handleTabChange = (form: FormType) => {
    setActiveForm(form);
    resetFormState();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, endpoint: string) => {
    e.preventDefault();
    setFormState({ loading: true, success: false, error: null });

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setFormState({ loading: false, success: true, error: null });
      (e.target as HTMLFormElement).reset();
    } catch {
      setFormState({
        loading: false,
        success: false,
        error: "Something went wrong. Please try again or email us directly.",
      });
    }
  };

  const tabs: { value: FormType; label: string; description: string }[] = [
    {
      value: "founder",
      label: "Submit a Pitch",
      description: "For founders seeking investment",
    },
    {
      value: "investor",
      label: "Investor Inquiry",
      description: "For LPs interested in our fund",
    },
    {
      value: "general",
      label: "General Contact",
      description: "For all other inquiries",
    },
  ];

  const inputClass =
    "w-full px-4 py-3 border border-gray-200 focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-[var(--muted-foreground)] mb-2";

  return (
    <div>
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => handleTabChange(tab.value)}
            className={`px-6 py-3 text-center transition-all ${
              activeForm === tab.value
                ? "bg-[var(--gold)] text-black"
                : "bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--gold)]/20"
            }`}
          >
            <span className="block text-sm tracking-[0.1em] uppercase font-medium">
              {tab.label}
            </span>
            <span className="block text-xs mt-1 opacity-75">{tab.description}</span>
          </button>
        ))}
      </div>

      {/* Success Message */}
      {formState.success && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-800 text-center">
          <p className="font-medium">Thank you for reaching out!</p>
          <p className="text-sm mt-1">We&apos;ll get back to you within two weeks.</p>
        </div>
      )}

      {/* Error Message */}
      {formState.error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-800 text-center">
          <p>{formState.error}</p>
        </div>
      )}

      {/* Founder Pitch Form */}
      {activeForm === "founder" && (
        <form onSubmit={(e) => handleSubmit(e, "/api/forms/pitch")} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>First Name *</label>
              <input type="text" name="first_name" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Last Name *</label>
              <input type="text" name="last_name" required className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email *</label>
            <input type="email" name="email" required className={inputClass} />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Company Name *</label>
              <input type="text" name="company_name" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Website</label>
              <input type="url" name="website" placeholder="https://" className={inputClass} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Stage</label>
              <select name="stage" className={inputClass}>
                <option value="">Select stage</option>
                <option value="pre-seed">Pre-Seed</option>
                <option value="seed">Seed</option>
                <option value="series-a">Series A</option>
                <option value="series-b+">Series B+</option>
                <option value="growth">Growth</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Sector</label>
              <select name="sector" className={inputClass}>
                <option value="">Select sector</option>
                <option value="technology-infrastructure">Technology Infrastructure</option>
                <option value="privacy-security">Privacy & Security</option>
                <option value="ai-ml">AI / ML</option>
                <option value="fintech">Fintech</option>
                <option value="healthcare">Healthcare</option>
                <option value="climate-energy">Climate / Energy</option>
                <option value="enterprise">Enterprise Software</option>
                <option value="consumer">Consumer</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Location</label>
              <input type="text" name="location" placeholder="City, State/Country" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Funding Amount Seeking</label>
              <input type="text" name="funding_amount" placeholder="e.g., $2M" className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Pitch Summary *</label>
            <textarea
              name="pitch_summary"
              required
              rows={5}
              placeholder="Tell us about your company, the problem you're solving, and why now..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Deck URL</label>
            <input
              type="url"
              name="deck_url"
              placeholder="Link to your pitch deck (Google Drive, Docsend, etc.)"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={formState.loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formState.loading ? "Submitting..." : "Submit Pitch"}
          </button>
        </form>
      )}

      {/* Investor Inquiry Form */}
      {activeForm === "investor" && (
        <form onSubmit={(e) => handleSubmit(e, "/api/forms/investor")} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>First Name *</label>
              <input type="text" name="first_name" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Last Name *</label>
              <input type="text" name="last_name" required className={inputClass} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Email *</label>
              <input type="email" name="email" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input type="tel" name="phone" className={inputClass} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Organization</label>
              <input type="text" name="organization" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Investor Type</label>
              <select name="investor_type" className={inputClass}>
                <option value="">Select type</option>
                <option value="individual">Individual / Angel</option>
                <option value="family-office">Family Office</option>
                <option value="institutional">Institutional LP</option>
                <option value="fund-of-funds">Fund of Funds</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Investment Interest</label>
            <select name="investment_interest" className={inputClass}>
              <option value="">Select interest level</option>
              <option value="exploring">Just Exploring</option>
              <option value="active">Actively Looking to Invest</option>
              <option value="committed">Ready to Commit</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Message *</label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell us about your investment interests and how we can help..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={formState.loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formState.loading ? "Submitting..." : "Submit Inquiry"}
          </button>
        </form>
      )}

      {/* General Contact Form */}
      {activeForm === "general" && (
        <form onSubmit={(e) => handleSubmit(e, "/api/forms/contact")} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>First Name</label>
              <input type="text" name="first_name" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input type="text" name="last_name" className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email *</label>
            <input type="email" name="email" required className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Subject *</label>
            <input type="text" name="subject" required className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Message *</label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="How can we help?"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={formState.loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formState.loading ? "Submitting..." : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
}
