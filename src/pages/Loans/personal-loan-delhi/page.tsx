import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import Breadcrumb from '../../../components/layout/Breadcrumb';
import HeroSection from './component/HeroSection';
import StickyNavigation from './component/StickyNavigation';
import OverviewSection from '../../../components/personal-loan/OverviewSection';
import MobileStats from './component/MobileStats';
import FeesAndCharges from './component/FeesAndCharges';
import FeaturesBenefits from './component/FeaturesBenefits';
import TypesOfLoans from './component/TypesOfLoans';
import EMICalculator from './component/EMICalculator';
import EligibilitySection from './component/EligibilitySection';
import RequiredDocuments from './component/RequiredDocuments';
import InterestRateSection from './component/InterestRateSection';
import CitiesSection from './component/CitiesSection';
import TipsToImprove from './component/TipsToImprove';
import KeyAdvantages from './component/KeyAdvantages';
import HowToApply from './component/HowToApply';
import HowToChoose from './component/HowToChoose';
import FAQSection from './component/FAQSection';

const PersonalLoanChennaiPage = () => {
  return (
    <>
      <Header />
      <Breadcrumb items={[{ label: 'Loans', href: '#' }, { label: 'Personal Loan in Chennai' }]} />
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

export default PersonalLoanChennaiPage;