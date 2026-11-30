import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/Home";
import Blog from "./pages/Blog/page";
import BlogDetail from "./pages/BlogDetail/page";
import AboutPage from "./pages/About/page";
import PersonalLoansPage from "./pages/Loans/Personal-Loan/page";
import ContactUsPage from "./pages/ContactUs/page";
import ApplyNow from './pages/ApplyNow/page';
import LoanOffers from './pages/LoanOffers/LoanOffers';
import PersonalLoanBangalore from "./pages/Loans/personal-loan-bangalore/page";
import PersonalLoanChennai from "./pages/Loans/personal-loan-chennai/page";
import Calculators from "./pages/Calculators/Calculators/page";
import PersonalLoanEmiCalculator from "./pages/Calculators/Personal-loan-emi-calculator/page";
import SIPCalculator from "./pages/Calculators/SIP-Calculator/page";



function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<Blog />} />
           <Route path="/blogs" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/loans/personal-loan" element={<PersonalLoansPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/apply-now" element={<ApplyNow />} />
          <Route path="/loan-offers" element={<LoanOffers />} />
          <Route path="/personal-loan-bangalore" element={<PersonalLoanBangalore />} />
          <Route path="/personal-loan-chennai" element={<PersonalLoanChennai />} />
          <Route path="/calculators" element={<Calculators />} />
          <Route path="/Personal-loan-emi-calculator" element={<PersonalLoanEmiCalculator />} />
          <Route path="/SIP-calculator" element={<SIPCalculator />} />


          

        </Routes>
      </main>
    </div>
  );
}

export default App;