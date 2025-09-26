"use client";
import { motion } from "framer-motion";
import React from "react";

export default function Notfound() {
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50">
      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-6xl font-extrabold text-pink-600"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-gray-600 text-lg mt-4"
      >
        Oops! The page you are looking for doesn’t exist.
      </motion.p>

      <motion.a
        href="/"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="mt-6 px-6 py-3 bg-pink-600 text-white rounded-2xl shadow-md hover:bg-pink-700 transition"
      >
        Go Back Home
      </motion.a>
    </div>
  );
}
