import { motion } from 'framer-motion';

export default function HomePage({
  player = { name: 'الملك أحمد', score: 750, avatarUrl: null },
  onPlaySolo,
  onPlayWithFriends,
}) {
  return (
    <>
      {/* الغلاف: w-fit بيخلي عرضه يتحدد تلقائياً بعرض المحتوى (الزراير + بيانات اللاعب) */}
      <div className="relative mt-8 w-fit mx-auto">

        {/* الورقة بتتمدد تملى الغلاف بالظبط، مهما كان حجمه */}
        <img
          src="/assets/Paper.png"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-fill pointer-events-none select-none"
        />

        <div className="relative flex flex-col items-center gap-4 px-8 py-10 sm:px-12 sm:py-12 md:px-16 md:py-16">

          {/* بيانات اللاعب: الصورة + الاسم + السكور */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative shrink-0">
              <img
                src={player.avatarUrl || '/assets/default-avatar.png'}
                alt={player.name}
                className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-full border-4 border-amber-400 bg-white object-cover"
              />
              <span className="absolute -top-2 -right-1 text-lg sm:text-xl md:text-2xl">👑</span>
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="text-sm sm:text-lg md:text-2xl font-extrabold text-stone-800 whitespace-nowrap">
                {player.name}
              </h2>
              <div className="flex items-center gap-2 rounded-full border-2 border-amber-400 bg-white px-3 py-1 text-xs sm:text-sm md:text-base font-extrabold text-amber-600 w-fit">
                SCORE
                <span className="text-stone-800">{player.score}</span>
              </div>
            </div>
          </div>

          {/* زراير اللعب - هي اللي بتحدد عرض الورقة الفعلي */}
          <div className="flex gap-3 sm:gap-4 md:gap-6">
            <motion.img
              src="/assets/Alone Btn.png"
              alt="ألعب بمفردي"
              onClick={onPlaySolo}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-28 sm:w-36 md:w-52 lg:w-60 cursor-pointer drop-shadow-lg"
            />
            <motion.img
              src="/assets/With friends Btn.png"
              alt="ألعب مع أصدقائك"
              onClick={onPlayWithFriends}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-28 sm:w-36 md:w-52 lg:w-60 cursor-pointer drop-shadow-lg"
            />
          </div>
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