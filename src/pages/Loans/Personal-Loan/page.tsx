import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import Breadcrumb from '../../../components/layout/Breadcrumb';
import HeroSection from '../../../components/personal-loan/HeroSection';
import StickyNavigation from '../../../components/personal-loan/StickyNavigation';
import OverviewSection from '../../../components/personal-loan/OverviewSection';
import MobileStats from '../../../components/personal-loan/MobileStats';
import FeesAndCharges from '../../../components/personal-loan/FeesAndCharges';
import FeaturesBenefits from '../../../components/personal-loan/FeaturesBenefits';
import TypesOfLoans from '../../../components/personal-loan/TypesOfLoans';
import EMICalculator from '../../../components/personal-loan/EMICalculator';
import EligibilitySection from '../../../components/personal-loan/EligibilitySection';
import RequiredDocuments from '../../../components/personal-loan/RequiredDocuments';
import InterestRateSection from '../../../components/personal-loan/InterestRateSection';
import CitiesSection from '../../../components/personal-loan/CitiesSection';
import TipsToImprove from '../../../components/personal-loan/TipsToImprove';
import KeyAdvantages from '../../../components/personal-loan/KeyAdvantages';
import HowToApply from '../../../components/personal-loan/HowToApply';
import HowToChoose from '../../../components/personal-loan/HowToChoose';
import FAQSection from '../../../components/personal-loan/FAQSection';

const PersonalLoanPage = () => {
  return (
    <>
      <Header />
      <Breadcrumb items={[{ label: 'Loans', href: '#' }, { label: 'Personal Loan' }]} />
      <HeroSection />
      <StickyNavigation />
      <OverviewSection />
      <MobileStats />
      <FeesAndCharges />
      <FeaturesBenefits />
      <TypesOfLoans />
      <EMICalculator />
      <EligibilitySection />
      <RequiredDocuments />
      <InterestRateSection />
      <CitiesSection />
      <TipsToImprove />
      <KeyAdvantages />
      <HowToApply />
      <HowToChoose />
      <FAQSection />
      <Footer />
    </>
  );
};

export default PersonalLoanPage;