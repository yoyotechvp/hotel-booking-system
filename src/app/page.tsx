import { prisma } from '@/lib/prisma';

export default async function Home() {
  const hotel = await prisma.hotel.findFirst();

  return (
    <div className="container mx-auto px-4 py-8">
      {hotel ? (
        <div className="space-y-8">
          <div className="bg-gray-100 p-8 rounded-lg">
            <h1 className="text-4xl font-bold mb-4">{hotel.name}</h1>
            <p className="text-gray-600 mb-4">{hotel.address}</p>
            <p className="text-gray-800">{hotel.description}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20hotel%20room%20${index + 1}&image_size=landscape_4_3`} 
                  alt={`Room ${index + 1}`} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">Room {index + 1}</h3>
                  <p className="text-gray-600 text-sm mt-1">Comfortable room with modern amenities</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="font-bold">${(index + 1) * 100}/night</span>
                    <a href="/rooms" className="text-blue-600 hover:underline">View Rooms</a>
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