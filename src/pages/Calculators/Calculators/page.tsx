import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import Breadcrumb from "../../../components/layout/Breadcrumb";

type Category = "Loans" | "Savings" | "Investment" | "Tax & Salary";

interface Calculator {
  name: string;
  desc: string;
  href: string;
  category: Category;
}

const CALCULATORS: Calculator[] = [
  { name: "Personal Loan EMI", desc: "See your monthly instalment before you borrow.", href: "/personal-loan-emi-calculator", category: "Loans" },
  { name: "SIP Calculator", desc: "Estimate the future value of your investments.", href: "/sip-calculator", category: "Investment" },
  { name: "Home Renovation EMI", desc: "Plan repayments for your next home upgrade.", href: "/home-renovation-loan-emi-calculator", category: "Loans" },
  { name: "Wedding EMI", desc: "Budget monthly payments for a wedding loan.", href: "/marriage-loan-emi-calculator", category: "Loans" },
  { name: "Travel EMI", desc: "Spread trip costs and check the instalment.", href: "/travel-loan-emi-calculator", category: "Loans" },
  { name: "Fixed Deposit", desc: "Find the maturity value of a lump-sum deposit.", href: "/fixed-deposit-calculator", category: "Savings" },
  { name: "Recurring Deposit", desc: "Project what monthly deposits will add up to.", href: "/recurring-deposit-calculator", category: "Savings" },
  { name: "PPF", desc: "Project your Public Provident Fund balance.", href: "/ppf-calculator", category: "Savings" },
  { name: "EPF", desc: "Estimate your provident fund corpus.", href: "/epf-calculator", category: "Savings" },
  { name: "NSC", desc: "Check National Savings Certificate maturity.", href: "/nsc-calculator", category: "Savings" },
  { name: "KVP", desc: "Check Kisan Vikas Patra maturity.", href: "/kvp-calculator", category: "Savings" },
  { name: "SCSS", desc: "Estimate Senior Citizen Savings Scheme payouts.", href: "/scss-calculator", category: "Savings" },
  { name: "SSY", desc: "Plan Sukanya Samriddhi Yojana savings.", href: "/ssy-calculator", category: "Savings" },
  { name: "Post Office MIS", desc: "See the monthly income from your deposit.", href: "/post-office-mis-calculator", category: "Savings" },
  { name: "Mahila Samman", desc: "Estimate Mahila Samman certificate returns.", href: "/mahila-samman-calculator", category: "Savings" },
  { name: "APY", desc: "Plan Atal Pension Yojana contributions.", href: "/apy-calculator", category: "Savings" },
  { name: "SIP", desc: "Project the value of monthly investments.", href: "/sip-calculator", category: "Investment" },
  { name: "Mutual Funds", desc: "Estimate possible mutual fund growth.", href: "/mutual-funds-calculator", category: "Investment" },
  { name: "CAGR", desc: "Find the yearly growth rate of an investment.", href: "/cagr-calculator", category: "Investment" },
  { name: "Simple Interest", desc: "Work out interest on a principal amount.", href: "/simple-interest-calculator", category: "Investment" },
  { name: "Inflation", desc: "See how prices change over time.", href: "/inflation-calculator", category: "Investment" },
  { name: "Income Tax", desc: "Estimate your tax for the year.", href: "/income-tax-calculator", category: "Tax & Salary" },
  { name: "HRA", desc: "Work out your house rent allowance exemption.", href: "/hra-calculator", category: "Tax & Salary" },
  { name: "TDS", desc: "Estimate tax deducted at source.", href: "/tds-calculator", category: "Tax & Salary" },
  { name: "GST", desc: "Add or remove GST from an amount.", href: "/gst-calculator", category: "Tax & Salary" },
  { name: "Salary", desc: "Estimate your take-home pay.", href: "/salary-calculator", category: "Tax & Salary" },
  { name: "Gratuity", desc: "Estimate the gratuity due to you.", href: "/gratuity-calculator", category: "Tax & Salary" },
];

const FILTERS = ["All", "Loans", "Savings", "Investment", "Tax & Salary"] as const;

const GUIDES: { title: Category; text: string }[] = [
  { title: "Loans", text: "Try different amounts and tenures before applying. A longer tenure lowers the EMI but usually raises the total interest you pay." },
  { title: "Savings", text: "Compare deposit and government scheme options by maturity value, lock-in period and how often you receive money." },
  { title: "Investment", text: "Use projections to set goals. Market-linked returns are not guaranteed and can differ from any estimate." },
  { title: "Tax & Salary", text: "Get a quick view of deductions and take-home pay, then confirm the figures against current rules." },
];

const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
  * {
    font-family: 'Montserrat', sans-serif;
  }
`;

const CalculatorsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible = CALCULATORS.filter(
    (c) =>
      (filter === "All" || c.category === filter) &&
      `${c.name} ${c.desc}`.toLowerCase().includes(q)
  );

  return (
    <>
      <style>{fontStyle}</style>
      <div className="overflow-x-hidden bg-white">
        <Header />

        <main className="pb-12">
          <Breadcrumb items={[{ label: "Calculators" }]} />

          {/* Hero Section */}
          <section className="mx-auto mt-12 max-w-6xl px-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl lg:text-5xl">Financial Calculators</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500 sm:text-base">
              Run the numbers on loans, savings, investments and tax before you decide.
            </p>
          </section>

          {/* Search & Filter */}
          <section className="mx-auto mt-10 max-w-6xl px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search calculators..."
                aria-label="Search calculators"
                className="w-full rounded-full border border-gray-300 px-6 py-3 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 md:flex-1"
              />
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      filter === f ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 py-16">
            {/* Grid */}
            {visible.length > 0 ? (
              <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((c) => (
                  <li key={c.href}>
                    <Link
                      to={c.href}
                      className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{c.category}</span>
                      <h2 className="mt-2 text-lg font-semibold text-gray-800 group-hover:text-blue-600">{c.name} Calculator</h2>
                      <p className="mt-1 flex-1 text-sm text-gray-600">{c.desc}</p>
                      <span className="mt-4 text-sm font-semibold group-hover:text-blue-600">Calculate →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-10 text-center text-gray-500">No calculator matches your search.</p>
            )}

            {/* CTA */}
            <section className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 text-center sm:flex-row sm:p-8 sm:text-left">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">Need a personal loan?</h2>
                <p className="mt-1 text-sm text-gray-500">Check your options with PaisaCred.</p>
              </div>
              <Link to="/instant-personal-loan" className="shrink-0 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Apply Now
              </Link>
            </section>

            {/* Guides */}
            <section className="mt-10">
              <h2 className="border-l-4 border-blue-600 pl-4 text-2xl font-bold text-gray-800">Which calculator should you use?</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {GUIDES.map((g) => (
                  <div key={g.title} className="rounded-xl border border-gray-200 bg-white p-5">
                    <h3 className="font-bold">{g.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{g.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-gray-500">
                Results are estimates for planning only. Actual rates, charges, returns and eligibility may differ.
              </p>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CalculatorsPage;