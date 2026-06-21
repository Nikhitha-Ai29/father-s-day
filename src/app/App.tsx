import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { HeartParticles } from "./components/HeartParticles";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import familyAnimeImg from "@/imports/ChatGPT_Image_Jun_20__2026__07_33_26_PM.png";
import familyTempleImg from "@/imports/family_pic.jpeg";
import babaiPinnyImg from "@/imports/WhatsApp_Image_2026-06-20_at_7.20.50_PM.jpeg";
import familySelfieImg from "@/imports/WhatsApp_Image_2026-06-20_at_7.20.50_PM__1_.jpeg";

// ---------- Cute Animated Cake ----------
function CuteCake() {
  const [cakeState, setCakeState] = useState<"idle" | "cut" | "celebrate">("idle");
  const flameRef = useRef<number | null>(null);

  const handleCakeClick = () => {
    if (cakeState !== "idle") return;
    setCakeState("cut");
    setTimeout(() => {
      setCakeState("celebrate");
      launchConfetti();
    }, 700);
  };

  const launchConfetti = () => {
    const colors = ["#e91e8c", "#ff6bae", "#ffd700", "#a855f7", "#34d399"];
    const duration = 4000;
    const end = Date.now() + duration;
    const interval = setInterval(() => {
      if (Date.now() > end) { clearInterval(interval); return; }
      if ((window as any).confetti) {
        (window as any).confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors,
        });
        (window as any).confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors,
        });
      }
    }, 200);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-end justify-center" style={{ height: 220 }}>
        {/* Left half */}
        <motion.div
          style={{ overflow: "hidden", width: 100, transformOrigin: "right center" }}
          animate={cakeState === "cut" || cakeState === "celebrate" ? { x: -40, rotate: -8 } : { x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <svg width="100" height="200" viewBox="0 0 100 200" style={{ display: "block" }}>
            {/* Bottom tier left */}
            <rect x="0" y="128" width="100" height="62" rx="0" fill="#FF91B4" />
            <rect x="0" y="128" width="100" height="62" rx="0" ry="0" fill="#FF91B4" />
            {/* Frosting bottom */}
            <path d="M0,128 Q8,113 16,128 Q24,113 32,128 Q40,113 48,128 Q56,113 64,128 Q72,113 80,128 Q88,113 96,128 L100,128 L100,140 L0,140Z" fill="white" />
            {/* Bottom tier dots */}
            <circle cx="20" cy="160" r="6" fill="#FFE066" />
            <circle cx="50" cy="155" r="5" fill="#A8E6CF" />
            <circle cx="80" cy="162" r="6" fill="#FF6BAE" />
            {/* Top tier left */}
            <rect x="10" y="72" width="90" height="58" fill="#FF6BAE" />
            {/* Frosting top */}
            <path d="M10,72 Q18,57 26,72 Q34,57 42,72 Q50,57 58,72 Q66,57 74,72 Q82,57 90,72 Q96,57 100,72 L100,85 L10,85Z" fill="white" />
            {/* Top tier dots */}
            <circle cx="30" cy="100" r="5" fill="#FFE066" />
            <circle cx="70" cy="97" r="4" fill="#fff" opacity="0.7" />
            {/* Candle 1 */}
            <rect x="25" y="48" width="12" height="28" rx="3" fill="#FFB3C6" />
            <rect x="30" y="44" width="2" height="8" rx="1" fill="#888" />
            {/* Candle 2 */}
            <rect x="62" y="48" width="12" height="28" rx="3" fill="#B5EAD7" />
            <rect x="67" y="44" width="2" height="8" rx="1" fill="#888" />
          </svg>
        </motion.div>

        {/* Right half */}
        <motion.div
          style={{ overflow: "hidden", width: 100, transformOrigin: "left center" }}
          animate={cakeState === "cut" || cakeState === "celebrate" ? { x: 40, rotate: 8 } : { x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <svg width="100" height="200" viewBox="100 0 100 200" style={{ display: "block" }}>
            {/* Bottom tier right */}
            <rect x="100" y="128" width="100" height="62" rx="0" fill="#FF91B4" />
            {/* Frosting bottom */}
            <path d="M100,128 Q108,113 116,128 Q124,113 132,128 Q140,113 148,128 Q156,113 164,128 Q172,113 180,128 Q188,113 196,128 L200,128 L200,140 L100,140Z" fill="white" />
            {/* Bottom tier dots */}
            <circle cx="120" cy="165" r="5" fill="#A8E6CF" />
            <circle cx="150" cy="158" r="6" fill="#FFE066" />
            <circle cx="180" cy="163" r="5" fill="#FF6BAE" />
            {/* Top tier right */}
            <rect x="100" y="72" width="90" height="58" fill="#FF6BAE" />
            {/* Frosting top */}
            <path d="M100,72 Q108,57 116,72 Q124,57 132,72 Q140,57 148,72 Q156,57 164,72 Q172,57 180,72 Q188,57 196,72 L200,72 L200,85 L100,85Z" fill="white" />
            {/* Top tier dots */}
            <circle cx="130" cy="100" r="4" fill="#fff" opacity="0.7" />
            <circle cx="170" cy="98" r="5" fill="#FFE066" />
            {/* Candle 3 */}
            <rect x="113" y="48" width="12" height="28" rx="3" fill="#FFDAC1" />
            <rect x="118" y="44" width="2" height="8" rx="1" fill="#888" />
            {/* Candle 4 */}
            <rect x="158" y="48" width="12" height="28" rx="3" fill="#C7CEEA" />
            <rect x="163" y="44" width="2" height="8" rx="1" fill="#888" />
          </svg>
        </motion.div>

        {/* Flames layer (animated, only visible when idle) */}
        <AnimatePresence>
          {cakeState === "idle" && (
            <motion.div
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-0 left-0 w-full pointer-events-none"
              style={{ height: 50 }}
            >
              {[36, 73, 127, 170].map((x, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{ left: x, top: 0, width: 14 }}
                  animate={{ scaleY: [1, 1.25, 0.85, 1.1, 1], scaleX: [1, 0.8, 1.1, 0.9, 1] }}
                  transition={{ repeat: Infinity, duration: 0.35 + i * 0.07, ease: "easeInOut" }}
                >
                  <svg width="14" height="22" viewBox="0 0 14 22">
                    <ellipse cx="7" cy="14" rx="5" ry="9" fill="#FF9D00" />
                    <ellipse cx="7" cy="17" rx="3" ry="6" fill="#FFE066" />
                    <ellipse cx="7" cy="19" rx="2" ry="3" fill="#fff" opacity="0.6" />
                  </svg>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Whole cake bounce when idle */}
      </div>

      {/* Click to cut button */}
      <AnimatePresence mode="wait">
        {cakeState === "idle" && (
          <motion.div
            key="cut-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.button
              onClick={handleCakeClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full text-white font-bold text-lg shadow-lg cursor-pointer"
              style={{ background: "linear-gradient(135deg, #e91e8c, #ff6bae)", fontFamily: "'Nunito', sans-serif" }}
            >
              ✂️ Cut the Cake!
            </motion.button>
            <motion.p
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-pink-400 text-sm font-semibold"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              Click the cake or the button! 🎂
            </motion.p>
          </motion.div>
        )}

        {cakeState === "celebrate" && (
          <motion.div
            key="celebrate-msg"
            initial={{ opacity: 0, y: 30, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 150 }}
            className="text-center space-y-3"
          >
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-3xl md:text-4xl font-black"
              style={{ fontFamily: "'Pacifico', cursive", color: "#e91e8c" }}
            >
              Happy Father's Day! 🎉
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl font-black"
              style={{ fontFamily: "'Pacifico', cursive", color: "#ff6bae" }}
            >
              I Love You Babai! ❤️
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-4xl"
            >
              🥰🎈💖🎊
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------- Slide content components ----------
const timelineData = [
  { title: "Childhood", description: "When you held my hand and taught me to take my first steps in life.", icon: "👶" },
  { title: "School Days", description: "You encouraged me to study, to dream big, and to never give up.", icon: "📚" },
  { title: "Intermediate", description: "Supporting my decisions and guiding me through important choices.", icon: "🎓" },
  { title: "Engineering", description: "Believing in my potential and making sacrifices for my education.", icon: "👩‍💻" },
  { title: "Future Dreams", description: "Standing beside me as I chase my aspirations and build my future.", icon: "✨" },
];

const lifeLessons = [
  { title: "Responsibility", message: "You taught me to take ownership of my actions and always do what's right.", icon: "🎯" },
  { title: "Hard Work", message: "Through your example, I learned that dedication and effort lead to success.", icon: "💪" },
  { title: "Discipline", message: "You showed me the value of consistency and self-control in achieving goals.", icon: "⚡" },
  { title: "Kindness", message: "Your compassion taught me to treat everyone with respect and empathy.", icon: "💝" },
  { title: "Family Values", message: "Above all, you taught me that family is the greatest treasure in life.", icon: "👨‍👩‍👧‍👦" },
];

function SlideWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
      <div className="min-h-full flex items-start justify-center py-16 px-4">
        <div className="w-full max-w-4xl">{children}</div>
      </div>
    </div>
  );
}

function SlideBadge({ text }: { text: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-white text-sm font-bold shadow-md"
      style={{ background: "linear-gradient(135deg, #e91e8c, #ff6bae)" }}
    >
      <Heart className="w-4 h-4 fill-white" />
      {text}
    </div>
  );
}

function SlideTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-4xl md:text-5xl mb-8 text-center"
      style={{ fontFamily: "'Pacifico', cursive", color: "#e91e8c" }}
    >
      {children}
    </h2>
  );
}

// Slide 0: Hero
function HeroSlide({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center gap-8 pt-4">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, delay: 0.1 }}
        className="text-6xl"
      >
        💖
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl md:text-7xl leading-tight"
        style={{ fontFamily: "'Pacifico', cursive", color: "#e91e8c" }}
      >
        Happy Father's Day
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.5 },
          scale: { duration: 0.6, delay: 0.5 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
        }}
        className="relative w-full max-w-2xl aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-200"
        style={{ filter: "drop-shadow(0 12px 40px rgba(233,30,140,0.25))" }}
      >
        <ImageWithFallback
          src={familyAnimeImg}
          alt="Anime-style family portrait — father, mother, daughter Nikhitha, and two younger siblings smiling together on a sofa"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pink-900/50 via-transparent to-transparent" />
        {/* Sparkle overlays */}
        {[
          { top: "12%", left: "8%", delay: 0 },
          { top: "20%", right: "10%", delay: 0.7 },
          { bottom: "25%", left: "5%", delay: 1.3 },
          { top: "55%", right: "6%", delay: 0.4 },
        ].map((pos, i) => (
          <motion.span
            key={i}
            className="absolute text-xl pointer-events-none select-none"
            style={pos as React.CSSProperties}
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 1.8, delay: pos.delay, ease: "easeInOut" }}
          >
            ✨
          </motion.span>
        ))}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="text-white text-xl font-bold" style={{ fontFamily: "'Nunito', sans-serif", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
            Our Beautiful Family 💕
          </p>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-lg md:text-xl text-pink-700 max-w-xl leading-relaxed font-semibold"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        To the man who chose love, responsibility, and sacrifice every single day. From your daughter Nikhitha, with all her heart. 💗
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        onClick={onNext}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="px-10 py-4 rounded-full text-white text-lg font-bold shadow-xl cursor-pointer"
        style={{ background: "linear-gradient(135deg, #e91e8c, #ff6bae)", fontFamily: "'Nunito', sans-serif" }}
      >
        Begin Our Story ✨
      </motion.button>
    </div>
  );
}

// Slide 1: My Hero
function MyHeroSlide() {
  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="My Hero" />
      <SlideTitle>My Hero 💌</SlideTitle>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-pink-100"
      >
        {[
          "Dear Babai,",
          "When I was too young to understand life, you stood beside me.",
          "You supported me, guided me, encouraged me, and never stopped believing in me.",
          "You helped shape my future through your sacrifices, hard work, and endless care.",
          "You were there during my childhood, my education, my dreams, and every important step of my journey.",
          "Many of the opportunities I have today exist because of the support you gave me.",
          "You never asked for recognition.",
          "You simply did what a loving father would do.",
          "Thank you for being my guide, my protector, and my biggest supporter.",
          "You will always be one of the greatest blessings in my life. 💗",
        ].map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="text-lg text-pink-800 leading-relaxed mb-4"
            style={{ fontFamily: "'Nunito', sans-serif", fontWeight: i === 0 || i === 9 ? 700 : 400 }}
          >
            {line}
          </motion.p>
        ))}
        <p className="text-4xl text-center mt-4">❤️</p>
      </motion.div>
    </div>
  );
}

// Slide 2: Our Journey
function OurJourneySlide() {
  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="Our Journey" />
      <SlideTitle>Our Journey Together 🌟</SlideTitle>
      <p className="text-pink-600 text-center mb-10 font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>
        Every step of the way, you were there
      </p>
      <div className="relative w-full space-y-6">
        <div className="absolute left-8 top-0 bottom-0 w-1 rounded-full" style={{ background: "linear-gradient(to bottom, #e91e8c, #ff6bae, #ffd6ec)" }} />
        {timelineData.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="relative flex items-center gap-6 pl-20"
          >
            <div
              className="absolute left-2 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg border-3 border-white"
              style={{ background: "linear-gradient(135deg, #e91e8c, #ff6bae)" }}
            >
              {item.icon}
            </div>
            <div className="flex-1 bg-white rounded-2xl p-5 shadow-lg border border-pink-100">
              <h3 className="text-xl font-black text-pink-700 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                {item.title}
              </h3>
              <p className="text-pink-600" style={{ fontFamily: "'Nunito', sans-serif" }}>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 3: Life Lessons
function LifeLessonsSlide() {
  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="Life Lessons" />
      <SlideTitle>Life Lessons 📖</SlideTitle>
      <p className="text-pink-600 text-center mb-10 font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>
        The values you gifted me forever
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
        {lifeLessons.map((lesson, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100 cursor-default"
          >
            <div className="text-4xl mb-3">{lesson.icon}</div>
            <h3 className="text-xl font-black text-pink-700 mb-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
              {lesson.title}
            </h3>
            <p className="text-pink-600 leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
              {lesson.message}
            </p>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl p-6 shadow-lg border-2 border-pink-200 flex items-center justify-center md:col-span-2 lg:col-span-1"
        >
          <p className="text-2xl font-black text-center text-pink-700" style={{ fontFamily: "'Pacifico', cursive" }}>
            Thank you for being my greatest teacher 💖
          </p>
        </motion.div>
      </div>
    </div>
  );
}

// Slide 4: Memory Gallery
function MemoryGallerySlide() {
  const photos: { src: string; title: string; caption: string; imgStyle?: React.CSSProperties }[] = [
    {
      src: familyTempleImg,
      title: "Temple Blessings 🙏",
      caption: "Our family together at the temple",
      imgStyle: { objectPosition: "center 42%", transform: "scale(1.35)" },
    },
    {
      src: babaiPinnyImg,
      title: "Babai & Pinny 💖",
      caption: "The heart of our family",
      imgStyle: { objectPosition: "center 20%" },
    },
    {
      src: familySelfieImg,
      title: "Family Selfie 📸",
      caption: "All of us, always together",
      imgStyle: { transform: "rotate(-90deg) scale(1.55)", objectPosition: "center 30%" },
    },
  ];

  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="Precious Memories" />
      <SlideTitle>Precious Memories 📸</SlideTitle>
      <p className="text-pink-600 text-center mb-10 font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>
        Moments that will last forever in my heart
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: i * 0.18, type: "spring", stiffness: 120 }}
            whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? 1.5 : -1.5 }}
            className="group relative aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-pink-200 bg-pink-50"
          >
            <ImageWithFallback
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:brightness-110"
              style={photo.imgStyle}
            />
            {/* Always-visible label at bottom */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-pink-900/80 via-pink-900/40 to-transparent pt-8 pb-3 px-3">
              <p className="text-white font-bold text-sm text-center drop-shadow" style={{ fontFamily: "'Nunito', sans-serif" }}>
                {photo.title}
              </p>
              <p className="text-pink-200 text-xs text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 5: Thank You Letter
function ThankYouSlide() {
  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="A Letter From My Heart" />
      <SlideTitle>A Letter From My Heart 💌</SlideTitle>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-pink-100"
      >
        {[
          "Dear Babai,",
          "Today I simply want to say thank you.",
          "Thank you for every sacrifice.",
          "Thank you for every worry you carried for my future.",
          "Thank you for every moment you stood beside me.",
          "Thank you for believing in me even when I doubted myself.",
          "The person I am becoming today is because of your guidance, patience, support, and love.",
          "Every achievement I earn in the future will always carry your blessings.",
          "I am truly grateful to have you in my life.",
          "Happy Father's Day ❤️",
          "— Nikhitha",
        ].map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="text-lg leading-relaxed mb-4"
            style={{
              fontFamily: "'Nunito', sans-serif",
              color: "#7c1d5a",
              fontWeight: i === 0 || i === 9 || i === 10 ? 700 : 400,
              textAlign: i === 10 ? "right" : "left",
              fontStyle: i === 10 ? "italic" : "normal",
            }}
          >
            {line}
          </motion.p>
        ))}
      </motion.div>
    </div>
  );
}

// Slide 6: From My Heart
function FromMyHeartSlide() {
  return (
    <div className="flex flex-col items-center">
      <SlideBadge text="From My Heart" />
      <SlideTitle>From My Heart 🙏</SlideTitle>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-pink-100"
      >
        {[
          "Dear Babai and Pinny,",
          "There is something I want to say from the bottom of my heart.",
          "I am sorry.",
          "Sorry for the times I misunderstood you.",
          "Sorry for the moments when I became stubborn or failed to understand your intentions.",
          "Sorry if my words or actions ever caused stress, disappointment, sadness, or worry.",
          "As I grow older, I realize how much both of you have done for me and how many sacrifices you have made for my happiness and future.",
          "If I ever became the reason for your worries or sleepless nights, please forgive me.",
          "Thank you for loving me even when I made mistakes.",
          "Thank you for your patience, your support, and for never giving up on me.",
          "I promise to keep learning, keep growing, and keep working hard to make both of you proud.",
          "I love you both and I am grateful for everything you have done for me. ❤️",
        ].map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="text-lg leading-relaxed mb-4"
            style={{
              fontFamily: "'Nunito', sans-serif",
              color: "#7c1d5a",
              fontWeight: i === 0 || i === 2 || i === 11 ? 700 : 400,
            }}
          >
            {line}
          </motion.p>
        ))}
        <p className="text-4xl text-center mt-2">💕</p>
      </motion.div>
    </div>
  );
}

// Slide 7: Final + Cake
function FinalSlide() {
  const [showCake, setShowCake] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js";
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  return (
    <div className="flex flex-col items-center text-center gap-10 py-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="text-7xl"
      >
        ❤️
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-200 max-w-2xl w-full"
      >
        <blockquote
          className="text-2xl md:text-3xl mb-6 leading-relaxed"
          style={{ fontFamily: "'Pacifico', cursive", color: "#e91e8c" }}
        >
          My biological father gave me life.
        </blockquote>
        <p className="text-xl text-pink-700 mb-4 leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
          But the people who taught me how to live, dream, learn, and grow are my <strong>Babai</strong> and <strong>Pinny</strong>.
        </p>
        <p className="text-lg text-pink-600 mb-6 leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Every success I achieve will always carry your blessings, sacrifices, and love.
        </p>
        <p className="text-2xl font-black text-pink-500" style={{ fontFamily: "'Pacifico', cursive" }}>
          Thank you for being my family. 💖
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!showCake ? (
          <motion.button
            key="thank-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.6 }}
            onClick={() => setShowCake(true)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 rounded-full text-white text-xl font-black shadow-2xl cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e91e8c, #ff6bae)", fontFamily: "'Nunito', sans-serif" }}
          >
            Thank You For Everything ❤️
          </motion.button>
        ) : (
          <motion.div
            key="cake-section"
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 150 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-lg font-bold text-pink-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
              🎂 Click the cake to cut it! 🎂
            </p>
            <CuteCake />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------- Main App with Slideshow ----------
const SLIDES = [
  { id: "hero", label: "Home" },
  { id: "hero-letter", label: "My Hero" },
  { id: "journey", label: "Journey" },
  { id: "lessons", label: "Lessons" },
  { id: "gallery", label: "Gallery" },
  { id: "thankyou", label: "Letter" },
  { id: "heart", label: "Heart" },
  { id: "final", label: "Final" },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (index: number) => {
    if (index === current) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const next = () => current < SLIDES.length - 1 && goTo(current + 1);
  const prev = () => current > 0 && goTo(current - 1);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #fff0f8 0%, #ffe4f4 50%, #fff0f8 100%)" }}>
      <HeartParticles />

      {/* Slide viewport */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "tween", duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          {current === 0 && <SlideWrapper><HeroSlide onNext={next} /></SlideWrapper>}
          {current === 1 && <SlideWrapper><MyHeroSlide /></SlideWrapper>}
          {current === 2 && <SlideWrapper><OurJourneySlide /></SlideWrapper>}
          {current === 3 && <SlideWrapper><LifeLessonsSlide /></SlideWrapper>}
          {current === 4 && <SlideWrapper><MemoryGallerySlide /></SlideWrapper>}
          {current === 5 && <SlideWrapper><ThankYouSlide /></SlideWrapper>}
          {current === 6 && <SlideWrapper><FromMyHeartSlide /></SlideWrapper>}
          {current === 7 && <SlideWrapper><FinalSlide /></SlideWrapper>}
        </motion.div>
      </AnimatePresence>

      {/* Prev arrow */}
      <AnimatePresence>
        {current > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onClick={prev}
            className="fixed left-3 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-xl cursor-pointer border-2 border-pink-200"
            style={{ background: "white" }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-6 h-6" style={{ color: "#e91e8c" }} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Next arrow */}
      <AnimatePresence>
        {current < SLIDES.length - 1 && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={next}
            className="fixed right-3 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-xl cursor-pointer border-2 border-pink-200"
            style={{ background: "white" }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-6 h-6" style={{ color: "#e91e8c" }} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Dot navigation */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => goTo(i)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            className="rounded-full cursor-pointer transition-all duration-200"
            style={{
              width: i === current ? 28 : 10,
              height: 10,
              background: i === current ? "#e91e8c" : "#f9a8d4",
            }}
          />
        ))}
      </div>

      {/* Slide label */}
      <motion.div
        key={`label-${current}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full text-sm font-bold"
        style={{ background: "white", color: "#e91e8c", fontFamily: "'Nunito', sans-serif", boxShadow: "0 2px 12px rgba(233,30,140,0.15)", border: "1.5px solid #fce4f3" }}
      >
        {current + 1} / {SLIDES.length} · {SLIDES[current].label}
      </motion.div>
    </div>
  );
}
