import { useState } from 'react';

// أيقونة جوجل - SVG مباشر بدل مكتبة خارجية
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-6 h-6 md:w-7 md:h-7">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.6 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.5 0 10.4-1.9 14.3-5.1l-6.6-5.6C29.6 35 26.9 36 24 36c-5.4 0-9.9-3.4-11.6-8.2l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.6 5.6C39.9 37.2 44 31.7 44 24c0-1.3-.1-2.7-.4-3.5z"/>
    </svg>
  );
}

export default function SignUpPage() {
  const [loading, setLoading] = useState(false);

  function handleGoogleSignIn() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500); // تجربة مؤقتة بس - هتتستبدل بـ Firebase Auth
  }

  return (
    <>
      {/* الغلاف: w-fit بيخلي عرضه يتحدد تلقائياً بعرض المحتوى جواه بس */}
      <div className="relative mt-8 w-fit mx-auto">

        {/* الورقة بتتمدد تملى الغلاف بالظبط، مهما كان حجمه */}
        <img
          src="/assets/Paper.png"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-fill pointer-events-none select-none"
        />

        <img
          src="/assets/Castle.png"
          alt=""
          className="absolute top-8 left-8 w-45 sm:top-10 sm:left-10 sm:w-55 md:top-14 md:left-16 md:w-60 lg:top-16 lg:left-20 lg:w-80 xl:top-20 xl:left-24 xl:w-96 drop-shadow-lg"
        />

        {/* المحتوى الحقيقي - الـ padding هنا هو اللي بيحدد "المسافة الفاضية" حوالين المحتوى واللي هتوري حواف الورقة */}
        <div className="relative flex flex-col items-center justify-center gap-2 sm:gap-3 md:gap-5 px-10 py-14 sm:px-14 sm:py-16 md:px-24 md:py-24 text-center">

          <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-extrabold text-stone-800 whitespace-nowrap">
            سجل دخول لتلعب
          </h2>

          <p className="text-sm sm:text-base md:text-2xl lg:text-3xl font-bold text-stone-700 leading-relaxed whitespace-nowrap">
            سجل دخول بجيميل لتلعب
            <br />
            <span className="text-xs sm:text-sm md:text-lg lg:text-xl font-medium text-stone-500">
              ابدأ واستكمل تقدمك بسهولة
            </span>
          </p>

          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="mt-2 flex h-12 w-12 sm:h-14 sm:w-14 md:h-20 md:w-20 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-stone-200 transition hover:scale-105 active:scale-95 disabled:opacity-60"
          >
            {loading ? (
              <span className="h-5 w-5 md:h-7 md:w-7 animate-spin rounded-full border-2 border-stone-300 border-t-purple-600" />
            ) : (
              <GoogleIcon />
            )}
          </button>

          <p className="mt-1 text-[10px] sm:text-xs md:text-base text-stone-400 whitespace-nowrap">
            *تقدمك محفوظ في قاعدة البيانات
          </p>
        </div>
      </div>

      {/* الساحر (Brain) */}
      <img
        src="/assets/Brain.png"
        alt="الساحر"
        className="mt-8 w-48 sm:w-56 md:w-80 lg:w-96"
      />
    </>
  );
}