"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";

function HeaderComponent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="fixed top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[960px] px-2 sm:px-4">
        <div
          className="bg-white-800 shadow-lg border border-purple-700 backdrop-blur-sm"
          style={{ borderRadius: "12px" }}
        >
          <div className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-6">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Image
                src="/images/blog-icon.png"
                alt="My-BlogPost Icon"
                width={28}
                height={28}
                className="w-6 h-6 sm:w-8 sm:h-8 brightness-0 invert"
              />
              <Link
                href="/"
                className="text-lg sm:text-xl font-semibold text-white hover:text-gray-200 transition-colors"
              >
                My-BlogPost
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/posts"
                className="text-lg lg:text-xl text-gray-300 hover:text-white font-medium transition-colors"
              >
                Posts
              </Link>
              <Link
                href="/categories"
                className="text-lg lg:text-xl text-gray-300 hover:text-white font-medium transition-colors"
              >
                Categories
              </Link>
              <Link
                href="/about"
                className="text-lg lg:text-xl text-gray-300 hover:text-white font-medium transition-colors"
              >
                About
              </Link>
            </nav>

            {/* Desktop Action Items */}
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-lg lg:text-xl hidden lg:inline text-gray-300 font-medium">
                Sign in
              </span>
              <Button
                className="bg-white hover:bg-gray-100 text-gray-900 px-3 lg:px-4 py-1.5 rounded-xl font-medium transition-colors shadow-sm text-sm lg:text-base"
                asChild
              >
                <Link href="/signin" className="flex items-center space-x-1">
                  <span>Sign up</span>
                  <ArrowRight className="w-3 h-3 lg:w-4 lg:h-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-white hover:text-gray-200 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          />

          {/* Mobile Menu Panel */}
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full max-w-[360px] mx-auto px-4">
            <div
              className="bg-gray-900/95 backdrop-blur-md border border-purple-700 shadow-2xl"
              style={{ borderRadius: "16px" }}
            >
              <div className="p-6 space-y-6">
                {/* Navigation Links */}
                <nav className="space-y-4">
                  <Link
                    href="/posts"
                    className="block text-xl text-gray-300 hover:text-white font-medium transition-colors py-2"
                    onClick={toggleMobileMenu}
                  >
                    Posts
                  </Link>
                  <Link
                    href="/categories"
                    className="block text-xl text-gray-300 hover:text-white font-medium transition-colors py-2"
                    onClick={toggleMobileMenu}
                  >
                    Categories
                  </Link>
                  <Link
                    href="/about"
                    className="block text-xl text-gray-300 hover:text-white font-medium transition-colors py-2"
                    onClick={toggleMobileMenu}
                  >
                    About
                  </Link>
                </nav>

                {/* Divider */}
                <div className="border-t border-gray-700" />

                {/* Mobile Action Items */}
                <div className="space-y-4">
                  <Link
                    href="/signin"
                    className="block text-xl text-gray-300 hover:text-white font-medium transition-colors py-2"
                    onClick={toggleMobileMenu}
                  >
                    Sign in
                  </Link>
                  <Button
                    className="w-full bg-white hover:bg-gray-100 text-gray-900 px-4 py-3 rounded-xl font-medium transition-colors shadow-sm text-lg"
                    asChild
                  >
                    <Link
                      href="/signin"
                      className="flex items-center justify-center space-x-2"
                      onClick={toggleMobileMenu}
                    >
                      <span>Sign up</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Dynamic import to prevent hydration issues with browser extensions
import dynamic from "next/dynamic";

const Header = dynamic(() => Promise.resolve(HeaderComponent), {
  ssr: false,
  loading: () => (
    <header className="fixed top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[960px] px-2 sm:px-4">
      <div
        className="bg-white-800 shadow-lg border border-purple-700 backdrop-blur-sm"
        style={{ borderRadius: "12px" }}
      >
        <div className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-6">
          {/* Skeleton loader */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-600 rounded animate-pulse" />
            <div className="w-24 h-5 bg-gray-600 rounded animate-pulse" />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <div className="w-12 h-4 bg-gray-600 rounded animate-pulse" />
            <div className="w-20 h-4 bg-gray-600 rounded animate-pulse" />
            <div className="w-12 h-4 bg-gray-600 rounded animate-pulse" />
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-8 bg-gray-600 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </header>
  ),
});

export default Header;
