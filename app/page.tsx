
"use client";

import { useState } from "react";

import Sidebar from "@/features/chat/components/sidebar";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuClose={() => setIsMobileMenuOpen(false)}
      />

      <main className="chat-main">
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          Menu
        </button>

        <h1>AI Assistant</h1>
        <p>Your AI assistant is being built.</p>
      </main>
    </div>
  );
}
