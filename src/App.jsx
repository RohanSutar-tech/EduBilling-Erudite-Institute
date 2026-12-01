import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EligibilitySection from './components/EligibilitySection';
import TrainingProgramSection from './components/TrainingProgramSection';
import JobRolesSection from './components/JobRolesSection';
import HiringCompaniesSection from './components/HiringCompaniesSection';
import LocationsSection from './components/LocationsSection';
import SalaryPlacementSection from './components/SalaryPlacementSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <EligibilitySection />
        <TrainingProgramSection />
        <JobRolesSection />
        <HiringCompaniesSection />
        <LocationsSection />
        <SalaryPlacementSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
