'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';

interface BookingFormData {
  roomId: string;
  checkIn: string;
  checkOut: string;
}

export default function NewBookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  
  const roomId = searchParams.get('roomId') || '';
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '');
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">You need to login to book a room</h1>
        <a href="/auth" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Login / Register
        </a>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!roomId || !checkIn || !checkOut) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
      setError('Check-out date must be after check-in date');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roomId, checkIn, checkOut }),
      });

      if (response.ok) {
        router.push('/bookings');
      } else {
        const data = await response.json();
        setError(data.error || 'Booking failed');
      }
    } catch (error) {
      setError('Internal server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Book a Room</h1>
      
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="roomId" className="block text-sm font-medium mb-1">Room ID</label>
            <input
              type="text"
              id="roomId"
              value={roomId}
              readOnly
              className="w-full px-4 py-2 border rounded-md bg-gray-100"
            />
          </div>
          
          <div>
            <label htmlFor="checkIn" className="block text-sm font-medium mb-1">Check-in Date</label>
            <input
              type="date"
              id="checkIn"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
          
          <div>
            <label htmlFor="checkOut" className="block text-sm font-medium mb-1">Check-out Date</label>
            <input
              type="date"
              id="checkOut"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}