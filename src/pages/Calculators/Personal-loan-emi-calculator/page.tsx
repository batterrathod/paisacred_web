import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import Breadcrumb from "../../../components/layout/Breadcrumb";

const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
  * {
    font-family: 'Montserrat', sans-serif;
  }
`;

// Assumed share of monthly income that can go to all EMIs. Adjust to your lending policy.
const PROFILES = {
  salaried: { label: "Salaried", ratio: 0.5 },
  self: { label: "Self-employed", ratio: 0.4 },
} as const;

type Profile = keyof typeof PROFILES;

const SECTIONS = [
  { id: "criteria", label: "Eligibility criteria" },
  { id: "how", label: "How to use" },
  { id: "benefits", label: "Benefits" },
  { id: "types", label: "Loan types" },
  { id: "factors", label: "Factors" },
  { id: "faq", label: "FAQs" },
];

const CRITERIA = [
  { point: "Income proof", salaried: "Salary slips and bank statement", self: "Income tax returns and bank statement" },
  { point: "Work history", salaried: "Time in current job and total experience", self: "Years the business has been running" },
  { point: "Identity and address", salaried: "PAN and address proof", self: "PAN, address and business proof" },
  { point: "Credit record", salaried: "Repayment history is checked", self: "Repayment history is checked" },
];

const BENEFITS = [
  { title: "Instant estimate", text: "Results update as you move the sliders." },
  { title: "Better planning", text: "Know a comfortable EMI before you apply." },
  { title: "Easy comparison", text: "Change tenure or rate and see the effect at once." },
  { title: "No sign-up", text: "Use the calculator without sharing personal details." },
];

const LOAN_TYPES = [
  { title: "Personal loan", to: "/personal-loan" },
  { title: "Instant personal loan", to: "/instant-personal-loan" },
  { title: "Wedding loan", to: "/wedding-loan" },
  { title: "Travel loan", to: "/travel-and-vacation-loan" },
  { title: "Home renovation loan", to: "/home-renovation-loan" },
  { title: "Emergency expense loan", to: "/emergency-expense-loan" },
];

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

interface SliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (v: number) => void;
}

const SliderField: React.FC<SliderProps> = ({ id, label, value, min, max, step, suffix, onChange }) => {
  const clamp = (v: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">{label}</label>
        <div className="flex items-center rounded-lg border border-gray-300 bg-white px-3 focus-within:ring-2 focus-within:ring-blue-500">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={draft ?? value}
            onChange={(e) => {
              setDraft(e.target.value);
              const v = Number(e.target.value);
              if (e.target.value !== "" && v >= min && v <= max) onChange(v);
            }}
            onBlur={() => {
              if (draft !== null) onChange(clamp(draft === "" ? min : Number(draft)));
              setDraft(null);
            }}
            className="h-10 w-full bg-transparent text-right text-base font-bold text-gray-800 focus:outline-none sm:w-32"
          />
          <span className="ml-2 text-sm text-gray-500">{suffix}</span>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="mt-3 w-full accent-blue-600"
      />
    </div>
  );
};

const FAQ_API_URL = "http://localhost/web/get_faqs.php?category=loan-eligibility-calculator";

interface Faq {
  id: number;
  question: string;
  answer: string;
}

const STEPS = [
  "Enter your monthly take-home income.",
  "Add the total of EMIs you already pay each month.",
  "Set the interest rate and tenure you expect.",
  "Read your estimated loan amount and EMI.",
];

const FACTORS = [
  { title: "Income", text: "A higher, steady income leaves more room for a new instalment." },
  { title: "Existing EMIs", text: "Current repayments reduce what you can take on." },
  { title: "Credit history", text: "Timely repayment usually helps your application." },
  { title: "Tenure and rate", text: "These decide how much loan a given EMI can support." },
];

const LoanEligibilityCalculatorPage: React.FC = () => {
  const [income, setIncome] = useState(80000);
  const [existingEmi, setExistingEmi] = useState(20000);
  const [rate, setRate] = useState(14);
  const [years, setYears] = useState(3);

  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [faqStatus, setFaqStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch(FAQ_API_URL, { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data) => {
        if (!data.success) throw new Error(data.message);
        setFaqs(data.faqs ?? []);
        setFaqStatus("ready");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("Failed to load FAQs", err);
        setFaqStatus("error");
      });
    return () => controller.abort();
  }, []);

  const [profile, setProfile] = useState<Profile>("salaried");

  const emi = Math.max(0, income * PROFILES[profile].ratio - existingEmi);
  const r = rate / 12 / 100;
  const n = years * 12;
  const amount = r > 0 ? (emi * (1 - Math.pow(1 + r, -n))) / r : emi * n;
  const totalPayable = emi * n;

  return (
    <>
      <style>{fontStyle}</style>
      <div className="bg-white">
        <Header />

        <main className="pb-12">
          <Breadcrumb items={[{ label: "Calculators", href: "/calculators" }, { label: "Loan Eligibility Calculator" }]} />

          <section className="mx-auto mt-12 max-w-6xl px-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl lg:text-5xl">Loan Eligibility Calculator</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500 sm:text-base">
              Use the PaisaCred calculator to estimate how much you may be able to borrow.
            </p>
          </section>

          {/* Calculator */}
          <section className="mx-auto mt-10 max-w-6xl px-6">
            <div className="grid gap-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 sm:p-8 lg:grid-cols-5">
              <div className="space-y-7 lg:col-span-3">
                <div className="inline-flex rounded-full bg-gray-100 p-1">
                  {(Object.keys(PROFILES) as Profile[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={profile === key}
                      onClick={() => setProfile(key)}
                      className={`rounded-full px-4 py-2 text-sm font-medium ${profile === key ? "bg-blue-600 text-white shadow" : "text-gray-600"}`}
                    >
                      {PROFILES[key].label}
                    </button>
                  ))}
                </div>
                <SliderField id="income" label="Monthly income" value={income} min={15000} max={10000000} step={5000} suffix="₹" onChange={setIncome} />
                <SliderField id="emi" label="Existing monthly EMIs" value={existingEmi} min={0} max={5000000} step={5000} suffix="₹" onChange={setExistingEmi} />
                <SliderField id="rate" label="Interest rate" value={rate} min={8} max={36} step={0.25} suffix="% p.a." onChange={setRate} />
                <SliderField id="years" label="Tenure" value={years} min={1} max={7} step={1} suffix="years" onChange={setYears} />
              </div>

              <div className="flex flex-col justify-center rounded-xl bg-blue-600 p-6 text-center text-white lg:col-span-2" aria-live="polite">
                <p className="text-sm text-blue-100">Estimated loan amount</p>
                <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{inr(amount)}</p>
                <div
                  role="img"
                  aria-label="Principal and interest split"
                  className="mx-auto mt-6 h-28 w-28 rounded-full p-4"
                  style={{ background: `conic-gradient(#fff 0 ${totalPayable ? (amount / totalPayable) * 100 : 0}%, #93c5fd 0 100%)` }}
                >
                  <div className="h-full w-full rounded-full bg-blue-600" />
                </div>
                <p className="mt-2 text-xs text-blue-100">White: principal · Light blue: interest</p>
                <dl className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm">
                  <div className="flex justify-between gap-3"><dt>Monthly EMI</dt><dd className="font-semibold">{inr(emi)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>Total interest</dt><dd className="font-semibold">{inr(totalPayable - amount)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>Total payable</dt><dd className="font-semibold">{inr(totalPayable)}</dd></div>
                </dl>
                {emi === 0 && <p className="mt-4 text-sm">Your existing EMIs leave no room under this estimate.</p>}
                <Link to="/instant-personal-loan" className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 hover:bg-gray-100">
                  Apply Now
                </Link>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-500">
              Estimate only. Actual eligibility, rate and charges depend on the lender.
            </p>
          </section>

          {/* Content */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <nav aria-label="On this page" className="flex flex-wrap gap-2 lg:flex-col">
                {SECTIONS.map((x) => (
                  <a key={x.id} href={`#${x.id}`} className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-600 hover:text-white lg:rounded-lg">
                    {x.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="space-y-14">
              <section id="criteria" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Loan eligibility criteria</h2>
                <p className="mt-4 text-sm text-gray-500">Lenders set their own rules. These are the things they commonly check.</p>
                <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-gray-50 text-gray-700">
                      <tr><th className="p-3">Check</th><th className="p-3">Salaried</th><th className="p-3">Self-employed</th></tr>
                    </thead>
                    <tbody className="text-gray-600">
                      {CRITERIA.map((c) => (
                        <tr key={c.point} className="border-t border-gray-200">
                          <td className="p-3 font-semibold text-gray-800">{c.point}</td>
                          <td className="p-3">{c.salaried}</td>
                          <td className="p-3">{c.self}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="how" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">How to use the PaisaCred calculator</h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3 rounded-xl border border-gray-200 p-5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
                      <p className="text-sm text-gray-600">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="benefits" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Why use it</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {BENEFITS.map((x) => (
                    <div key={x.title} className="rounded-xl bg-gray-50 p-5">
                      <h3 className="font-semibold text-gray-800">{x.title}</h3>
                      <p className="mt-2 text-sm text-gray-500">{x.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="types" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Explore loan types</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {LOAN_TYPES.map((x) => (
                    <Link key={x.to} to={x.to} className="rounded-xl border border-gray-200 p-5 text-sm font-semibold text-gray-800 transition hover:-translate-y-1 hover:text-blue-600 hover:shadow-xl">
                      {x.title} →
                    </Link>
                  ))}
                </div>
              </section>

              <section id="factors" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">What affects eligibility</h2>
                <ul className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200">
                  {FACTORS.map((f) => (
                    <li key={f.title} className="p-5">
                      <h3 className="font-semibold text-gray-800">{f.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">{f.text}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {(faqStatus !== "ready" || faqs.length > 0) && (
                <section id="faq" className="scroll-mt-24">
                  <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Frequently asked questions</h2>
                  <div className="mt-6 space-y-3">
                    {faqStatus === "loading" && <p className="text-sm text-gray-500">Loading questions...</p>}
                    {faqStatus === "error" && <p className="text-sm text-red-600">Unable to load questions right now.</p>}
                    {faqs.map((f) => (
                      <details key={f.id} className="rounded-xl border border-gray-200 p-5">
                        <summary className="cursor-pointer font-semibold text-gray-800">{f.question}</summary>
                        <p className="mt-3 whitespace-pre-line text-sm text-gray-500">{f.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default LoanEligibilityCalculatorPage;