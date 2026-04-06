"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";
import { Stethoscope, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap" });
const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function MedicalAILabPortal() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth out the mouse tracking for fluid motion
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Parallax Shifts
  // Move cards slightly away from the mouse
  const cardTranslateX = useTransform(springX, [0, 1], [15, -15]);
  const cardTranslateY = useTransform(springY, [0, 1], [15, -15]);

  // Background orb moves slightly away from the mouse (amplified effect)
  const orbTranslateX = useTransform(springX, [0, 1], [40, -40]);
  const orbTranslateY = useTransform(springY, [0, 1], [40, -40]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize values between 0 and 1
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className={`min-h-screen bg-[#FAFAFC] text-[#1E293B] overflow-hidden relative flex flex-col items-center justify-center ${inter.className}`}>

      {/* Background glowing orb */}
      <motion.div
        className="absolute w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[#0055FF]/10 rounded-full blur-3xl pointer-events-none"
        style={{
          x: orbTranslateX,
          y: orbTranslateY,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Header */}
      <header className="absolute top-0 w-full p-6 flex items-center justify-center md:justify-start z-20 gap-4">
        <img src="/logo.png" alt="MAI Lab Logo - Medical Artificial Intelligence Laboratory" className="h-12 w-auto drop-shadow-md" />
        <h1 className="uppercase tracking-[0.2em] text-xs font-semibold text-[#64748B] hidden lg:block">
          Medical Artificial Intelligence Laboratory
        </h1>
      </header>

      {/* Hero Section */}
      <main className="z-10 flex flex-col items-center w-full max-w-5xl px-6 py-20">
        <div className="text-center mb-16 max-w-3xl">
          <h2 className={`text-4xl md:text-5xl lg:text-5xl font-bold mb-6 text-[#1E293B] leading-tight ${playfair.className}`}>
            Your Perspective Shapes the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055FF] to-[#00E5FF]">Future of Healthcare AI.</span>
          </h2>
          <p className="text-[#64748B] text-lg md:text-xl font-light">
            Select your professional background to access your specialized evaluation portal.
          </p>
        </div>

        {/* Cards Container */}
        <div className="flex flex-col md:flex-row gap-6 w-full justify-center items-stretch perspective-1000">

          {/* Card 1: Clinical */}
          <Link href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAApfeTuNUN1JERjJIVTFMQVREWVNTSVpZQkJKWkw5Mi4u" className="block w-full md:w-[360px] group outline-none" aria-label="I am a Medical House Officer">
            <motion.div
              style={{
                x: cardTranslateX,
                y: cardTranslateY,
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{
                scale: 1.03,
                y: -20,
                boxShadow: "0px 30px 60px -15px rgba(0, 85, 255, 0.3)",
                borderColor: "rgba(96, 165, 250, 0.5)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="h-full bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-8 flex flex-col transition-colors duration-300 relative z-10 hover:z-20 group-focus-visible:ring-4 group-focus-visible:ring-blue-500/50"
            >
              <div className="mb-8 font-medium">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0055FF] text-xs font-semibold uppercase tracking-wider">
                  ~5-7 Min Survey
                </span>
              </div>
              <div className="bg-[#FAFAFC] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-[#0055FF] group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                <Stethoscope size={28} strokeWidth={2} />
              </div>
              <h3 className={`text-3xl font-semibold mb-3 ${playfair.className} leading-tight`}>
                I am a Medical House Officer
              </h3>
              <div className="mt-auto pt-8 flex items-center text-[#64748B] group-hover:text-[#0055FF] font-medium transition-colors text-sm">
                Enter clinical evaluation <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

          {/* Card 2: General */}
          <Link href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAApfeTuNURjBHT0lKWjFKNzI2WUw0TVZVTlFFNVc2Mi4u" className="block w-full md:w-[360px] group outline-none" aria-label="I am a non-clinician">
            <motion.div
              style={{
                x: cardTranslateX,
                y: cardTranslateY,
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5, // Out of phase for organic float
              }}
              whileHover={{
                scale: 1.03,
                y: -20,
                boxShadow: "0px 30px 60px -15px rgba(0, 85, 255, 0.3)",
                borderColor: "rgba(96, 165, 250, 0.5)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="h-full bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-8 flex flex-col transition-colors duration-300 relative z-10 hover:z-20 group-focus-visible:ring-4 group-focus-visible:ring-blue-500/50"
            >
              <div className="mb-8 font-medium">
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[#64748B] group-hover:bg-blue-50 group-hover:text-[#0055FF] transition-colors text-xs font-semibold uppercase tracking-wider">
                  ~5 Min Survey
                </span>
              </div>
              <div className="bg-[#FAFAFC] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-[#64748B] group-hover:text-[#0055FF] group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                <Globe size={28} strokeWidth={2} />
              </div>
              <h3 className={`text-3xl font-semibold mb-3 ${playfair.className} leading-tight`}>
                I am a non-clinician
              </h3>
              <div className="mt-auto pt-8 flex items-center text-[#64748B] group-hover:text-[#0055FF] font-medium transition-colors text-sm">
                Enter general evaluation <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

        </div>
      </main>
    </div>
  );
}
