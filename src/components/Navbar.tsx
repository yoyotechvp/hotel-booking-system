'use client';

import { useState } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import Link from 'next/link';

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          Hotel Booking System
        </Link>
        
        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/rooms" className="hover:text-blue-600">Rooms</Link>
          <Link href="/bookings" className="hover:text-blue-600">My Bookings</Link>
          
          {session ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, {session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/auth" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Login / Register
            </Link>
          )}
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-2 space-y-2">
            <Link href="/" className="block py-2 hover:text-blue-600">Home</Link>
            <Link href="/rooms" className="block py-2 hover:text-blue-600">Rooms</Link>
            <Link href="/bookings" className="block py-2 hover:text-blue-600">My Bookings</Link>
            
            {session ? (
              <div className="py-2 space-y-2">
                <span className="block text-sm">Welcome, {session.user?.name}</span>
                <button
                  onClick={() => signOut()}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/auth" className="block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-center">
                Login / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}