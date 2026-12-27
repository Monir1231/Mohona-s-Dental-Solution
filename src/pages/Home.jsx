import Hero from '../sections/Hero.jsx';
import { AboutSection, DoctorSection, ImplantSection, ServicesSection, WhyUsSection } from '../sections/AboutServices.jsx';
import { AppointmentSection, BlogSection, FaqSection, MapSection, TestimonialsSection } from '../sections/SocialSections.jsx';
export default function Home() {
  return (<>
    <Hero /><AboutSection /><ServicesSection /><ImplantSection /><DoctorSection />
    <WhyUsSection /><TestimonialsSection /><AppointmentSection /><FaqSection />
    <BlogSection /><MapSection />
  </>);
}
