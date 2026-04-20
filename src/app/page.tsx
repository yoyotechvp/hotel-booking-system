'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkIn && checkOut) {
      router.push(`/rooms?checkIn=${checkIn}&checkOut=${checkOut}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gray-100 p-8 rounded-lg">
        <h1 className="text-4xl font-bold mb-4">Grand Hotel</h1>
        <p className="text-gray-600 mb-4">123 Main Street, City Center</p>
        <p className="text-gray-800 mb-6">A luxurious hotel with modern amenities and excellent service.</p>
        
        {/* Date search form */}
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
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
          <div className="flex-1">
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
          <div className="flex items-end">
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
              Search Available Rooms
            </button>
          </div>
        </form>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Featured Rooms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20hotel%20room%20${index}&image_size=landscape_4_3`} 
                alt={`Room ${index}`} 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Room {index === 1 ? '101' : index === 2 ? '201' : '301'}</h3>
                <p className="text-gray-600 text-sm mt-1">{index === 1 ? 'Single' : index === 2 ? 'Double' : 'Suite'} Room</p>
                <p className="text-gray-700 text-sm mt-2 line-clamp-2">Comfortable room with modern amenities and excellent service.</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="font-bold">${index === 1 ? '100' : index === 2 ? '150' : '250'}/night</span>
                  <div className="flex space-x-2">
                    <a href={`/rooms/${index}`} className="text-blue-600 hover:underline text-sm">View Details</a>
                    <a href={`/bookings/new?roomId=${index}`} className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">Book Now</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}