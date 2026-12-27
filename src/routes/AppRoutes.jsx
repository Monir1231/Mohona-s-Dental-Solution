import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';

// Inner pages load on demand; the homepage stays in the initial bundle.
const inner = () => import('../pages/InnerPages.jsx');
const About = lazy(() => inner().then((m) => ({ default: m.About })));
const Services = lazy(() => inner().then((m) => ({ default: m.Services })));
const Doctors = lazy(() => inner().then((m) => ({ default: m.Doctors })));
const Appointment = lazy(() => inner().then((m) => ({ default: m.Appointment })));
const Blog = lazy(() => inner().then((m) => ({ default: m.Blog })));
const BlogDetails = lazy(() => inner().then((m) => ({ default: m.BlogDetails })));
const Contact = lazy(() => inner().then((m) => ({ default: m.Contact })));
const Faq = lazy(() => inner().then((m) => ({ default: m.Faq })));
const NotFound = lazy(() => inner().then((m) => ({ default: m.NotFound })));

const fallback = <div className="py-24 text-center text-primary font-semibold">Loading…</div>;
const page = (El) => <Suspense fallback={fallback}><El /></Suspense>;

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={page(About)} />
        <Route path="services" element={page(Services)} />
        <Route path="doctors" element={page(Doctors)} />
        <Route path="appointment" element={page(Appointment)} />
        <Route path="blog" element={page(Blog)} />
        <Route path="blog/:slug" element={page(BlogDetails)} />
        <Route path="contact" element={page(Contact)} />
        <Route path="faq" element={page(Faq)} />
        <Route path="*" element={page(NotFound)} />
      </Route>
    </Routes>
  );
}
