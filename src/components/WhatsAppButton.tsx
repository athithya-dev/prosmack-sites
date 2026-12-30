'use client';

import React from 'react';
import Magnetic from './Magnetic';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-[98] mb-[env(safe-area-inset-bottom)] pointer-events-auto">
      <Magnetic range={40}>
        <a
          href="https://wa.me/918778908047?text=Hi%20ProSmack%20team%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-110 active:scale-95 cursor-pointer outline-none"
        >
          {/* Official WhatsApp Vector Logo */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            className="w-6 h-6 sm:w-7 sm:h-7 text-white"
          >
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.783 6.676L2.559 29.59l7.075-1.855A13.28 13.28 0 0 0 16.004 29.333c7.364 0 13.333-5.97 13.333-13.333S23.368 2.667 16.004 2.667Zm0 24.444a11.06 11.06 0 0 1-5.639-1.545l-.405-.24-4.198 1.1 1.12-4.093-.264-.42A11.067 11.067 0 0 1 4.89 16c0-6.129 4.985-11.111 11.114-11.111 6.128 0 11.11 4.982 11.11 11.111 0 6.129-4.982 11.111-11.11 11.111Zm6.095-8.322c-.334-.168-1.976-.975-2.282-1.087-.306-.111-.529-.167-.752.167-.223.334-.864 1.087-1.059 1.31-.195.223-.39.25-.724.084-.334-.167-1.41-.52-2.685-1.658-.993-.885-1.663-1.979-1.858-2.313-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.111-.223.056-.418-.028-.585-.084-.167-.752-1.812-1.031-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.64-.012a1.227 1.227 0 0 0-.891.418c-.306.334-1.17 1.143-1.17 2.787 0 1.644 1.198 3.233 1.365 3.456.167.223 2.358 3.6 5.713 5.048.798.345 1.421.551 1.906.705.801.255 1.53.219 2.106.133.642-.096 1.976-.808 2.254-1.588.279-.78.279-1.449.195-1.588-.083-.14-.306-.223-.64-.39Z" />
          </svg>
        </a>
      </Magnetic>
    </div>
  );
}
