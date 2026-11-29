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

const FAQ_API_URL = "http://localhost/web/get_faqs.php?category=sip-calculator";

interface Faq {
  id: number;
  question: string;
  answer: string;
}

const SECTIONS = [
  { id: "growth", label: "Year-wise growth" },
  { id: "how", label: "How to use" },
  { id: "benefits", label: "Benefits" },
  { id: "explore", label: "More calculators" },
  { id: "factors", label: "Factors" },
  { id: "faq", label: "FAQs" },
];

const STEPS = [
  "Enter the amount you plan to invest each month.",
  "Set the yearly return you want to assume.",
  "Choose how many years you will invest.",
  "Read your invested amount, estimated returns and total value.",
];

const BENEFITS = [
  { title: "Instant estimate", text: "Results update as you move the sliders." },
  { title: "Goal planning", text: "See what a monthly amount could grow into." },
  { title: "Easy comparison", text: "Change the return or period and see the effect at once." },
  { title: "No sign-up", text: "Use the calculator without sharing personal details." },
];

const MORE_CALCULATORS = [
  { title: "Mutual funds", to: "/mutual-funds-calculator" },
  { title: "CAGR", to: "/cagr-calculator" },
  { title: "PPF", to: "/ppf-calculator" },
  { title: "Fixed deposit", to: "/fixed-deposit-calculator" },
  { title: "Recurring deposit", to: "/recurring-deposit-calculator" },
  { title: "Inflation", to: "/inflation-calculator" },
];

const FACTORS = [
  { title: "Monthly amount", text: "A larger instalment builds a larger corpus." },
  { title: "Time", text: "Staying invested longer gives returns more time to compound." },
  { title: "Return rate", text: "Market-linked returns change and are not guaranteed." },
  { title: "Costs and tax", text: "Fund expenses, exit loads and taxes can lower what you receive." },
];

// Value of a SIP paid at the start of each month.
const sipValue = (monthly: number, annualRate: number, months: number) => {
  const i = annualRate / 12 / 100;
  return i > 0 ? monthly * ((Math.pow(1 + i, months) - 1) / i) * (1 + i) : monthly * months;
};

const SipCalculatorPage: React.FC = () => {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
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

  const invested = monthly * years * 12;
  const total = sipValue(monthly, rate, years * 12);
  const returns = total - invested;
  const yearly = Array.from({ length: years }, (_, k) => ({
    year: k + 1,
    invested: monthly * (k + 1) * 12,
    value: sipValue(monthly, rate, (k + 1) * 12),
  }));

  return (
    <>
      <style>{fontStyle}</style>
      <div className="bg-white">
        <Header />

        <main className="pb-12">
          <Breadcrumb items={[{ label: "Calculators", href: "/calculators" }, { label: "SIP Calculator" }]} />

          <section className="mx-auto mt-12 max-w-6xl px-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl lg:text-5xl">SIP Calculator</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500 sm:text-base">
              Use the PaisaCred calculator to estimate what your monthly investment could become.
            </p>
          </section>

          {/* Calculator */}
          <section className="mx-auto mt-10 max-w-6xl px-6">
            <div className="grid gap-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 sm:p-8 lg:grid-cols-5">
              <div className="space-y-7 lg:col-span-3">
                <SliderField id="monthly" label="Monthly investment" value={monthly} min={500} max={1000000} step={500} suffix="₹" onChange={setMonthly} />
                <SliderField id="rate" label="Expected return" value={rate} min={1} max={30} step={0.5} suffix="% p.a." onChange={setRate} />
                <SliderField id="years" label="Time period" value={years} min={1} max={40} step={1} suffix="years" onChange={setYears} />
              </div>

              <div className="flex flex-col justify-center rounded-xl bg-blue-600 p-6 text-center text-white lg:col-span-2" aria-live="polite">
                <p className="text-sm text-blue-100">Estimated total value</p>
                <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{inr(total)}</p>
                <div
                  role="img"
                  aria-label="Invested amount and returns split"
                  className="mx-auto mt-6 h-28 w-28 rounded-full p-4"
                  style={{ background: `conic-gradient(#fff 0 ${(invested / total) * 100}%, #93c5fd 0 100%)` }}
                >
                  <div className="h-full w-full rounded-full bg-blue-600" />
                </div>
                <p className="mt-2 text-xs text-blue-100">White: invested · Light blue: returns</p>
                <dl className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm">
                  <div className="flex justify-between gap-3"><dt>Invested amount</dt><dd className="font-semibold">{inr(invested)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>Estimated returns</dt><dd className="font-semibold">{inr(returns)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>Total value</dt><dd className="font-semibold">{inr(total)}</dd></div>
                </dl>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-500">
              Illustration only. Mutual fund investments are subject to market risks and returns are not guaranteed.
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
              <section id="growth" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Year-wise growth</h2>
                <div className="mt-6 max-h-96 overflow-auto rounded-xl border border-gray-200">
                  <table className="w-full min-w-[420px] text-right text-sm">
                    <thead className="sticky top-0 bg-gray-50 text-gray-700">
                      <tr><th className="p-3 text-left">Year</th><th className="p-3">Invested</th><th className="p-3">Returns</th><th className="p-3">Value</th></tr>
                    </thead>
                    <tbody className="text-gray-600">
                      {yearly.map((y) => (
                        <tr key={y.year} className="border-t border-gray-200">
                          <td className="p-3 text-left">{y.year}</td>
                          <td className="p-3">{inr(y.invested)}</td>
                          <td className="p-3">{inr(y.value - y.invested)}</td>
                          <td className="p-3 font-semibold text-gray-800">{inr(y.value)}</td>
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

              <section id="explore" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Explore more calculators</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {MORE_CALCULATORS.map((x) => (
                    <Link key={x.to} to={x.to} className="rounded-xl border border-gray-200 p-5 text-sm font-semibold text-gray-800 transition hover:-translate-y-1 hover:text-blue-600 hover:shadow-xl">
                      {x.title} →
                    </Link>
                  ))}
                </div>
              </section>

              <section id="factors" className="scroll-mt-24">
                <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">What affects SIP value</h2>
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

export default SipCalculatorPage;