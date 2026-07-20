import { Outlet } from 'react-router-dom';
import Footer from './Footer';

export default function Layout({ showLogo = true, showFooter = true }) {
  return (
    <div dir="rtl" className="relative min-h-screen w-full overflow-hidden flex flex-col items-center px-4 py-6">

      {/* الخلفية - بتفضل موجودة بدون ما تتهد بين الصفحات */}
      <img
        src="/assets/background.png"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />

      {showLogo && (
        <img
          src="/assets/Logo.png"
          alt="مملكة الأذكياء"
          className="relative z-10 mt-4 w-full max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-xl"
        />
      )}

      {/* هنا React Router بيحط الصفحة الحالية بس، مش الصفحة كلها بيتهد */}
      <main className="relative z-10 flex flex-1 w-full flex-col items-center">
        <Outlet />
      </main>

      {showFooter && <Footer />}
    </div>
  );
}