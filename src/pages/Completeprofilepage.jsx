import { useState } from 'react';
import { avatars } from '../data/avatars';
import { motion } from 'framer-motion';

export default function CompleteProfilePage({ onConfirm }) {
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]?.id ?? null);
  const [name, setName] = useState('');

  function handleConfirm() {
    onConfirm?.({ name, avatarId: selectedAvatar });
  }

  return (
    <>
      {/* الغلاف: w-fit بيخلي عرضه يتحدد تلقائياً بعرض المحتوى جواه */}
      <div className="relative mt-8 w-fit mx-auto">

        <img
          src="/assets/Paper.png"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-fill pointer-events-none select-none"
        />

        <div className="relative flex flex-col items-center gap-4 px-8 py-10 sm:px-12 sm:py-12 md:px-16 md:py-16 text-center">

          <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-stone-800 whitespace-nowrap">
            اختر شخصيتك الفريدة
          </h2>

          {/* شبكة الأفاتارات - بتاخد سكرول رأسي لو الصور زادت عن المساحة المتاحة */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4 max-h-64 sm:max-h-72 md:max-h-80 overflow-y-auto p-1">
            {avatars.map((avatar) => (

<motion.button
  key={avatar.id}
  onClick={() => setSelectedAvatar(avatar.id)}
 whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.93 }}
  transition={{ type: 'spring', stiffness: 300 }}
  style={{ willChange: 'transform' }}
  className={`flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 cursor-pointer items-center justify-center rounded-xl border-4 bg-white transition ${
    selectedAvatar === avatar.id
      ? 'border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]'
      : 'border-stone-200'
  }`}
>
  <img
    src={avatar.src}
    alt={avatar.name}
    className="h-full w-full object-contain p-1"
  />
</motion.button>
            ))}
          </div>

          <h3 className="mt-2 text-base sm:text-lg md:text-xl font-bold text-stone-800">
            اسمك الخاص هنا
          </h3>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اكتب اسمك... (الاسم المستعار)"
            className="w-full max-w-xs sm:max-w-sm rounded-full border-2 border-stone-300 bg-white px-5 py-2 text-center text-sm sm:text-base text-stone-700 outline-none focus:border-amber-400"
          />

          <motion.button
  onClick={handleConfirm}
  disabled={!name.trim()}
  whileHover={{ scale: name.trim() ? 1.05 : 1 }}
  whileTap={{ scale: name.trim() ? 0.93 : 1 }}
  transition={{ type: 'spring', stiffness: 300 }}
  className="mt-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
>
  <img
    src="/buttons/confirmBtn.png"
    alt="تأكيد"
    className="w-40 sm:w-48 md:w-56"
  />
</motion.button>

          <p className="mt-1 text-[10px] sm:text-xs md:text-sm text-stone-400">
            *اسمك وصورتك يحفظان في قاعدة البيانات
          </p>
        </div>
      </div>

      {/* الساحر */}
      <img
        src="/assets/Brain.png"
        alt="الساحر"
        className="mt-8 w-48 sm:w-56 md:w-80 lg:w-96"
      />
    </>
  );
}