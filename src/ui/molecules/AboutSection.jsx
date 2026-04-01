// src/ui/molecules/AboutSection.jsx
import { motion } from 'framer-motion';

// ─── Framer Motion Variants ───────────────────────────────────────────────────
const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── أيقونات SVG ──────────────────────────────────────────────────────────────
const VisionIcon = () => (
  <svg className="size-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125v-.375c0-.621.504-1.125 1.125-1.125h.375m16.5.5v-.375c0-.621-.504-1.125-1.125-1.125h-.375M6 18.375V6.75A2.25 2.25 0 0 1 8.25 4.5h7.5A2.25 2.25 0 0 1 18 6.75v11.625m-12 0h12" />
  </svg>
);

const SocialIcon = () => (
  <svg className="size-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
  </svg>
);

const TrendIcon = () => (
  <svg className="size-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
  </svg>
);

const TrackIcon = () => (
  <svg className="size-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
  </svg>
);

// ─── بيانات الكروت ────────────────────────────────────────────────────────────
const features = [
  {
    id: 'vision',
    icon: <VisionIcon />,
    tag: 'الفكرة',
    title: 'رحلتك السينمائية\nكلها هنا',
    description:
      'كل اللي شوفته واللي ناوي تشوفه في مكان واحد. نظم قوائمك ووثق رحلتك السينمائية عشان مفيش فيلم يفلت منك.',
    size: 'large',   // lg:row-span-2
    accent: '#10B981',
    // Decorative: mock watchlist UI
    decorative: (
      <div className="mt-6 space-y-2.5 select-none" dir="rtl">
        {[
          { title: 'Oppenheimer', year: '2023', rating: '9.2', watched: true  },
          { title: 'Dune: Part Two', year: '2024', rating: '8.7', watched: true  },
          { title: 'The Brutalist',  year: '2024', rating: '8.9', watched: false },
          { title: 'Nosferatu',      year: '2024', rating: '7.8', watched: false },
        ].map((film, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm"
          >
            <div className={`size-2 rounded-full shrink-0 ${film.watched ? 'bg-primary' : 'bg-white/20'}`} />
            <span className="flex-1 text-sm text-white/80 truncate">{film.title}</span>
            <span className="text-xs text-white/30">{film.year}</span>
            <span className="text-xs font-bold text-primary/80">{film.rating}★</span>
          </div>
        ))}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-dashed border-primary/20">
          <div className="size-2 rounded-full bg-transparent border border-white/20" />
          <span className="text-sm text-white/20 italic">أضف فيلم جديد...</span>
        </div>
      </div>
    ),
  },
  {
    id: 'social',
    icon: <SocialIcon />,
    tag: 'الشلة',
    title: 'السينما\nأحلى بالشلة',
    description:
      'شوف صحابك بيتابعوا إيه، ودردش معاهم في آخر حلقة نزلت أو فيلم عجبك. السينما تجربة بنشاركها مش مجرد فرجة.',
    size: 'normal',
    accent: '#3B82F6',
    decorative: (
      <div className="mt-5 space-y-2 select-none" dir="rtl">
        {[
          { avatar: '🎭', name: 'أحمد', action: 'شاف', movie: 'Interstellar', time: 'دلوقتي' },
          { avatar: '🎬', name: 'سارة',  action: 'رتبت', movie: 'The Zone of Interest', time: '5د' },
          { avatar: '🍿', name: 'كريم',  action: 'ضاف', movie: 'Conclave',   time: '12د' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.05]">
            <span className="text-lg">{item.avatar}</span>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-white/80">{item.name} </span>
              <span className="text-xs text-white/40">{item.action} </span>
              <span className="text-xs font-medium text-blue-400 truncate">{item.movie}</span>
            </div>
            <span className="text-[10px] text-white/20 shrink-0">{item.time}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'trend',
    icon: <TrendIcon />,
    tag: 'التريند',
    title: 'اللي مكسر\nالدنيا دلوقتي',
    description:
      'تحديثات لحظية من TMDB لكل اللي مكسر الدنيا في شباك التذاكر. هتبقى أول واحد يعرف الخبر وهو لسه طالع من الفرن.',
    size: 'normal',
    accent: '#F59E0B',
    decorative: (
      <div className="mt-5 select-none" dir="rtl">
        <div className="flex items-end gap-1.5 h-16">
          {[65, 82, 55, 95, 72, 88, 60, 100, 78, 92].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all"
              style={{
                height: `${h}%`,
                background: i === 7
                  ? 'linear-gradient(to top, #F59E0B, #FCD34D)'
                  : `rgba(245,158,11,${0.15 + i * 0.03})`,
              }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="text-xs text-white/30">الأسبوع ده</span>
          <span className="text-xs font-bold text-amber-400">+24% مشاهدات</span>
        </div>
      </div>
    ),
  },
  {
    id: 'track',
    icon: <TrackIcon />,
    tag: 'الإحصائيات',
    title: 'بروفايل سينمائي\nيعبر عنك',
    description:
      'ساعات مشاهدة، أنواع مفضلة، متوسط تقييماتك. بروفايلك السينمائي بيحكي عنك أكتر من أي bio.',
    size: 'large',   // lg:row-span-2
    accent: '#8B5CF6',
    decorative: (
      <div className="mt-6 space-y-4 select-none" dir="rtl">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'فيلم شوفتهم', value: '247', unit: '' },
            { label: 'ساعة مشاهدة', value: '412', unit: 'h' },
            { label: 'متوسط تقييمك', value: '7.8', unit: '★' },
            { label: 'في الـ Watchlist', value: '63', unit: '' },
          ].map((stat, i) => (
            <div key={i} className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-center">
              <div className="text-xl font-black text-white">
                {stat.value}<span className="text-xs text-purple-400 ml-0.5">{stat.unit}</span>
              </div>
              <div className="text-[10px] text-white/30 mt-0.5 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>
        {/* Genre bars */}
        <div className="space-y-2">
          <p className="text-[10px] text-white/25 font-semibold uppercase tracking-widest">أنواع مفضلة</p>
          {[
            { genre: 'دراما',   pct: 85 },
            { genre: 'أكشن',    pct: 62 },
            { genre: 'إثارة',   pct: 48 },
          ].map((g, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs text-white/40 w-10 text-left shrink-0">{g.genre}</span>
              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${g.pct}%`,
                    background: 'linear-gradient(to right, #8B5CF6, #6366F1)',
                  }}
                />
              </div>
              <span className="text-[10px] text-white/25 w-6 text-right">{g.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
const AboutSection = () => {
  return (
    <section className="relative z-20 bg-bg py-24 sm:py-32" dir="rtl">

      {/* subtle top separator glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold tracking-wide mb-4">
            ليه filmO؟
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            كل حاجة بتحبها في السينما<br />
            <span className="text-primary">في مكان واحد</span>
          </h2>
          <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
            مش بس موقع أفلام. ده مجتمع بيجمع محبين السينما الحقيقيين.
          </p>
        </motion.div>

        {/* ── Bento Grid ── */}
        <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">

          {/* ── Card 1: Vision (large — row-span-2, col-start-1) ── */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative lg:row-span-2 group"
          >
            {/* bg layer */}
            <div className="absolute inset-px rounded-2xl bg-surface lg:rounded-l-3xl" />
            {/* glow */}
            <div
              className="absolute inset-0 rounded-2xl lg:rounded-l-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: `inset 0 0 40px rgba(16,185,129,0.06)` }}
            />
            {/* content */}
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] lg:rounded-l-[calc(1.5rem+1px)] p-8">
              {/* icon + tag */}
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-primary/10 text-primary">
                  <VisionIcon />
                </span>
                <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">
                  {features[0].tag}
                </span>
              </div>
              {/* title */}
              <h3 className="text-2xl font-black text-white leading-tight whitespace-pre-line">
                {features[0].title}
              </h3>
              <p className="mt-3 text-sm text-white/45 leading-relaxed">
                {features[0].description}
              </p>
              {/* decorative */}
              {features[0].decorative}
            </div>
            {/* border overlay */}
            <div className="pointer-events-none absolute inset-px rounded-2xl shadow-sm outline outline-white/[0.06] lg:rounded-l-3xl group-hover:outline-primary/20 transition-all duration-500" />
          </motion.div>

          {/* ── Card 2: Social (top-center) ── */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative max-lg:row-start-1 group"
          >
            <div className="absolute inset-px rounded-2xl bg-surface max-lg:rounded-t-3xl" />
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: `inset 0 0 40px rgba(59,130,246,0.06)` }}
            />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] max-lg:rounded-t-[calc(1.5rem+1px)] p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <SocialIcon />
                </span>
                <span className="text-xs font-semibold text-blue-400/70 uppercase tracking-widest">
                  {features[1].tag}
                </span>
              </div>
              <h3 className="text-2xl font-black text-white leading-tight whitespace-pre-line">
                {features[1].title}
              </h3>
              <p className="mt-3 text-sm text-white/45 leading-relaxed">
                {features[1].description}
              </p>
              {features[1].decorative}
            </div>
            <div className="pointer-events-none absolute inset-px rounded-2xl shadow-sm outline outline-white/[0.06] group-hover:outline-blue-500/20 transition-all duration-500" />
          </motion.div>

          {/* ── Card 3: Trend (bottom-center) ── */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2 group"
          >
            <div className="absolute inset-px rounded-2xl bg-surface" />
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: `inset 0 0 40px rgba(245,158,11,0.06)` }}
            />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                  <TrendIcon />
                </span>
                <span className="text-xs font-semibold text-amber-400/70 uppercase tracking-widest">
                  {features[2].tag}
                </span>
              </div>
              <h3 className="text-2xl font-black text-white leading-tight whitespace-pre-line">
                {features[2].title}
              </h3>
              <p className="mt-3 text-sm text-white/45 leading-relaxed">
                {features[2].description}
              </p>
              {features[2].decorative}
            </div>
            <div className="pointer-events-none absolute inset-px rounded-2xl shadow-sm outline outline-white/[0.06] group-hover:outline-amber-500/20 transition-all duration-500" />
          </motion.div>

          {/* ── Card 4: Track (large — row-span-2, col-start-3) ── */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative lg:row-span-2 group"
          >
            <div className="absolute inset-px rounded-2xl bg-surface max-lg:rounded-b-3xl lg:rounded-r-3xl" />
            <div
              className="absolute inset-0 rounded-2xl lg:rounded-r-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: `inset 0 0 40px rgba(139,92,246,0.06)` }}
            />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] max-lg:rounded-b-[calc(1.5rem+1px)] lg:rounded-r-[calc(1.5rem+1px)] p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                  <TrackIcon />
                </span>
                <span className="text-xs font-semibold text-purple-400/70 uppercase tracking-widest">
                  {features[3].tag}
                </span>
              </div>
              <h3 className="text-2xl font-black text-white leading-tight whitespace-pre-line">
                {features[3].title}
              </h3>
              <p className="mt-3 text-sm text-white/45 leading-relaxed">
                {features[3].description}
              </p>
              {features[3].decorative}
            </div>
            <div className="pointer-events-none absolute inset-px rounded-2xl shadow-sm outline outline-white/[0.06] max-lg:rounded-b-3xl lg:rounded-r-3xl group-hover:outline-purple-500/20 transition-all duration-500" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;