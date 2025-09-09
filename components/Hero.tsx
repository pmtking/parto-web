"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ImageBg from "@/public/ChatGPT Image Sep 9, 2025, 03_45_41 PM.png";

export default function Hero() {
  return (
    <section className="relative z-10 flex flex-col md:flex-row items-center justify-between h-screen gap-x-40  px-6">
      {/* سمت چپ - متن */}
      <div className="flex-1 text-center md:text-right">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent leading-snug"
        >
          تجربه نسل جدید وب
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 text-base md:text-xl text-gray-200 max-w-xl mx-auto md:mx-0"
        >
          وب‌سایت‌های مدرن، سریع و تعاملی با Next.js 15، Tailwind CSS و رابط کاربری آینده‌نگر بسازید.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start"
        >
          <Link
            href="/get-started"
            className="px-6 py-3 rounded-xl bg-green-500 text-black font-semibold 
                       shadow-lg hover:shadow-green-500/50 hover:bg-green-400 transition"
          >
            شروع کنید
          </Link>
          <Link
            href="/learn-more"
            className="px-6 py-3 rounded-xl border border-green-400 text-green-400 
                       font-semibold hover:bg-green-400/10 transition"
          >
            بیشتر بدانید
          </Link>
        </motion.div>
      </div>

      {/* سمت راست - تصویر */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex-1 mt-10 md:mt-0 flex justify-center"
      >
        <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] 
                        bg-white/10 backdrop-blur-xl rounded-2xl border border-green-500/30 shadow-2xl flex items-center justify-center">
          <Image
            src={ImageBg}
            alt="تصویر هرو"
            width={400}
            height={400}
            className="object-contain"
          />
        </div>
      </motion.div>
    </section>
  );
}
