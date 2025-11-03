"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  console.log('isAuthenticated:', isAuthenticated);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated') === 'true';
      setIsAuthenticated(authStatus);
    };

    // check initially
    checkAuth();

    // Listen to storage events (other tabs) and custom auth events (same tab)
    const onStorage = (e) => {
      if (e.key === 'isAuthenticated') checkAuth();
    };

    const onAuthChanged = () => checkAuth();

    window.addEventListener('storage', onStorage);
    window.addEventListener('authChanged', onAuthChanged);

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('authChanged', onAuthChanged);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    // notify other listeners (same-tab) that auth state changed
    if (typeof window !== 'undefined') window.dispatchEvent(new Event('authChanged'));
    router.push('/login');
  };

  const toggleMenu = () => setIsOpen(v => !v);

  return (
    <header className="w-full border-b bg-white/60 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          irfanStore
        </Link>
        <div className="flex items-center">
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/"  className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-95">
              Home
            </Link>
            <Link href="/product" className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-95">
              Product
            </Link>
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="rounded-full bg-red-600 text-white px-4 py-2 text-sm hover:opacity-95"
              >
                Logout
              </button>
            ) : (
              <Link href="/login" className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-95">
                Login
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-md inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
            >
              {/* simple hamburger / close icon */}
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu panel */}
      <div className={`md:hidden bg-white/95 border-b ${isOpen ? 'block' : 'hidden'}`}>
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-2">
          <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-zinc-50">
            Home
          </Link>
          <Link href="/product" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-zinc-50">
            Product
          </Link>
          {isAuthenticated ? (
            <button onClick={() => { setIsOpen(false); handleLogout(); }} className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-white bg-red-600">
              Logout
            </button>
          ) : (
            <Link href="/login" onClick={() => setIsOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium bg-black text-white text-center">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}