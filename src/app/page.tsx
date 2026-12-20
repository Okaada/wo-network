import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Jobs from './components/Jobs';
import About from './components/About';
import Certifications from './components/Certifications';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const CompanyPage = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <Jobs />
        <About />
        <Certifications />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default CompanyPage;
