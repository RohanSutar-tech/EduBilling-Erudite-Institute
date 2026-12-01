import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  PhoneCall,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, INSTITUTE_INFO } from '../data/instituteData';

function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  qualification: '',
  stream: '',
  city: '',
  experience: 'Fresher',
};

const QUALIFICATION_OPTIONS = [
  'B.Tech / BE',
  'BCA / MCA',
  'B.Sc / M.Sc',
  'BBA / MBA',
  'B.Com / M.Com',
  'BA / MA',
  'B.Pharm / M.Pharm',
  'Nursing / Medical / Paramedical',
  'Other Graduate Degree',
];

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const buildWhatsappUrl = (data = formData) => {
    const hasDetails = data.fullName.trim().length > 0;
    const text = hasDetails
      ? `Hello ${INSTITUTE_INFO.name}, I would like to apply for the 7-Day US Healthcare Training Program.\n\n• Name: ${data.fullName}\n• Mobile: ${data.mobile}\n• Email: ${data.email}\n• Qualification: ${data.qualification}\n• Stream: ${data.stream}\n• Current City: ${data.city}\n• Status: ${data.experience}`
      : `Hello ${INSTITUTE_INFO.name}, I would like to enquire about the 7-Day US Healthcare Training & Placement Program.`;
    return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = (data = formData) => {
    const subject = `Training Application – ${data.fullName || 'New Candidate'}`;
    const body = `Hello ${INSTITUTE_INFO.name} Admissions Team,\n\nI am interested in joining the 7-Day US Healthcare Training Program.\n\nFull Name: ${data.fullName}\nMobile Number: ${data.mobile}\nEmail Address: ${data.email}\nHighest Qualification: ${data.qualification}\nGraduation Stream: ${data.stream}\nCurrent City: ${data.city}\nCandidate Status: ${data.experience}\n\nPlease share the upcoming batch schedule.`;
    return `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanedMobile = formData.mobile.replace(/\D/g, '');
    if (cleanedMobile.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <Send className="h-4 w-4" aria-hidden="true" />
            Candidate Registration
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Apply Now & Contact Us
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Fill in your graduation details below or connect with our admissions desk directly via WhatsApp or phone.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Quick Contact Panel */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Direct Admissions Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Have questions about batch timings, eligibility, or interview coordination? Reach us immediately:
              </p>

              <div className="mt-6 space-y-3.5 text-sm">
                <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200/80">
                  <PhoneCall className="h-5 w-5 shrink-0 text-[#1e2d7d]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Admissions Helpline</div>
                    <div className="font-semibold text-slate-900">{CONTACT_CONFIG.phoneDisplay}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200/80">
                  <Mail className="h-5 w-5 shrink-0 text-[#1e2d7d]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Email</div>
                    <div className="font-semibold text-slate-900">{CONTACT_CONFIG.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200/80">
                  <Clock className="h-5 w-5 shrink-0 text-[#1e2d7d]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Counseling Hours</div>
                    <div className="font-semibold text-slate-900">{CONTACT_CONFIG.officeHours}</div>
                  </div>
                </div>
              </div>

              {/* Requested Quick Action Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#075E54]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp Us
                </a>
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1e2d7d] bg-white px-4 py-3 text-sm font-semibold text-[#1e2d7d] transition-all hover:bg-blue-50"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Right Candidate Enquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="animate-fade-up py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-950">
                  Application Details Prepared!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Thank you, <strong>{formData.fullName}</strong>. Send your completed enquiry directly via WhatsApp or Email for instant batch scheduling.
                </p>

                <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700 space-y-1">
                  <div><strong>Mobile:</strong> {formData.mobile}</div>
                  <div><strong>Email:</strong> {formData.email}</div>
                  <div><strong>Qualification:</strong> {formData.qualification} ({formData.stream})</div>
                  <div><strong>Current City:</strong> {formData.city} • {formData.experience}</div>
                </div>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsappUrl(formData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#075E54]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Send Enquiry on WhatsApp
                  </a>
                  <a
                    href={buildMailtoUrl(formData)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e2d7d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send via Email
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData(INITIAL_FORM);
                  }}
                  className="mt-5 text-xs font-semibold text-blue-700 underline underline-offset-4 hover:text-[#1e2d7d]"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    Candidate Enquiry Form
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    All fields are required so our counselor can guide you to the right batch.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Priya Sharma"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-xs font-semibold text-slate-700">
                      Mobile Number *
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="e.g., 9876543210"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., priya@example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="qualification" className="block text-xs font-semibold text-slate-700">
                      Highest Qualification *
                    </label>
                    <select
                      id="qualification"
                      name="qualification"
                      required
                      value={formData.qualification}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select qualification</option>
                      {QUALIFICATION_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="stream" className="block text-xs font-semibold text-slate-700">
                      Graduation Stream *
                    </label>
                    <input
                      id="stream"
                      name="stream"
                      type="text"
                      required
                      value={formData.stream}
                      onChange={handleChange}
                      placeholder="e.g., CSE / Commerce / Biotechnology"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-slate-700">
                      Current City *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g., Hyderabad / Pune / Nagpur"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Experience Level *
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {['Fresher', 'Experienced'].map((status) => (
                      <label
                        key={status}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                          formData.experience === status
                            ? 'border-[#1e2d7d] bg-blue-50 text-[#1e2d7d]'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="experience"
                          value={status}
                          checked={formData.experience === status}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {status}
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e2d7d] px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-blue-900/15 transition-all hover:bg-blue-800"
                >
                  Apply Now
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
