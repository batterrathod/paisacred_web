import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import Breadcrumb from '../../../components/layout/Breadcrumb';
import HeroSection from '../../../components/personal-loan-bangalore/HeroSection';
import StickyNavigation from '../../../components/personal-loan-bangalore/StickyNavigation';
import OverviewSection from '../../../components/personal-loan/OverviewSection';
import MobileStats from '../../../components/personal-loan-bangalore/MobileStats';
import FeesAndCharges from '../../../components/personal-loan-bangalore/FeesAndCharges';
import FeaturesBenefits from '../../../components/personal-loan-bangalore/FeaturesBenefits';
import TypesOfLoans from '../../../components/personal-loan-bangalore/TypesOfLoans';
import EMICalculator from '../../../components/personal-loan-bangalore/EMICalculator';
import EligibilitySection from '../../../components/personal-loan-bangalore/EligibilitySection';
import RequiredDocuments from '../../../components/personal-loan-bangalore/RequiredDocuments';
import InterestRateSection from '../../../components/personal-loan-bangalore/InterestRateSection';
import CitiesSection from '../../../components/personal-loan-bangalore/CitiesSection';
import TipsToImprove from '../../../components/personal-loan-bangalore/TipsToImprove';
import KeyAdvantages from '../../../components/personal-loan-bangalore/KeyAdvantages';
import HowToApply from '../../../components/personal-loan-bangalore/HowToApply';
import HowToChoose from '../../../components/personal-loan-bangalore/HowToChoose';
import FAQSection from '../../../components/personal-loan-bangalore/FAQSection';

const PersonalLoanBangalorePage = () => {
  return (
    <>
      <Header />
      <Breadcrumb items={[{ label: 'Loans', href: '#' }, { label: 'Personal Loan in Bangalore' }]} />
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

export default PersonalLoanBangalorePage;