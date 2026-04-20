import { prisma } from '@/lib/prisma';

export default async function Home() {
  const hotel = await prisma.hotel.findFirst();
  const rooms = await prisma.room.findMany({ take: 6 });

  return (
    <div className="container mx-auto px-4 py-8">
      {hotel ? (
        <div className="space-y-8">
          <div className="bg-gray-100 p-8 rounded-lg">
            <h1 className="text-4xl font-bold mb-4">{hotel.name}</h1>
            <p className="text-gray-600 mb-4">{hotel.address}</p>
            <p className="text-gray-800">{hotel.description}</p>
            <div className="mt-6">
              <a href="/rooms" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                View All Rooms
              </a>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold">Featured Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={room.imageUrl} 
                  alt={room.roomNumber} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{room.roomNumber}</h3>
                  <p className="text-gray-600 text-sm mt-1">{room.type} Room - Floor {room.floor}</p>
                  <p className="text-gray-700 text-sm mt-2 line-clamp-2">{room.description}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="font-bold">${room.price}/night</span>
                    <div className="flex space-x-2">
                      <a href={`/rooms/${room.id}`} className="text-blue-600 hover:underline text-sm">View Details</a>
                      <a href={`/bookings/new?roomId=${room.id}`} className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">Book Now</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4">Welcome to Hotel Booking System</h2>
          <p className="text-gray-600 mb-8">No hotels found. Please contact administrator.</p>
          <a href="/rooms" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            View Rooms
          </a>
        </div>
      )}
    </div>
  );
}