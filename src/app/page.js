"use client";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import SocialProof from "@/components/landing/SocialProof";
import FloatingElements from "@/components/landing/FloatingElements";
import Features from "@/components/landing/Features";
import { AlertCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-red-100 selection:text-red-900 overflow-x-hidden">
      {/* API End Banner */}
      <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-200 z-[60]">
        <div className="max-w-7xl flex mx-auto px-4 sm:px-6 lg:px-8 h-[3rem] items-center justify-center">
          <div className="flex items-center justify-center gap-3 text-center">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
            <p className="text-xs md:text-sm text-gray-800">
              <span className="font-semibold text-red-700">Project Archived:</span> Yelp API access has ended. This page serves as a showcase of what Cravemate was.
            </p>
          </div>
        </div>
      </div>

      <Header />

      <main className="relative">
        <Hero />

        {/* Visual Anchor for the "Fold" */}
        <div className="relative z-10 -mt-8 mb-0">
          <FloatingElements />
        </div>
        {/* <SocialProof /> */}
        <Features />

        {/* Footer placeholder */}
        <footer className="bg-neutral-50 py-12 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <div>Cravemate, innit?</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              {/* <a href="#" className="hover:text-black">
                Privacy
              </a>
              <a href="#" className="hover:text-black">
                Terms
              </a> */}
              <a href="https://github.com/rkhatta1/Cravemate" target="_blank" className="hover:text-black">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
