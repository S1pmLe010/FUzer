import { Outlet } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import ToastContainer from '../common/ToastContainer';
import ScrollToTop from '../common/ScrollToTop';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090B0A] text-[#F5F5F0]">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#D4AF62] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:text-[#090B0A]"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}
