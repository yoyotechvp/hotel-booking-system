import { prisma } from '@/lib/prisma';

interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  type: string;
  price: number;
  capacity: number;
  amenities: string;
  description: string;
  imageUrl: string;
}

export default async function RoomDetailPage({ params }: { params: { id: string } }) {
  const room = await prisma.room.findUnique({
    where: { id: params.id }
  });

  if (!room) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Room Not Found</h1>
        <a href="/rooms" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Back to Rooms
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <img 
            src={room.imageUrl} 
            alt={room.roomNumber} 
            className="w-full h-80 object-cover rounded-lg"
          />
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold">{room.roomNumber}</h1>
            <p className="text-gray-600">{room.type} Room - Floor {room.floor}</p>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Price</h3>
            <p className="text-2xl font-bold">${room.price}/night</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700">{room.description}</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Amenities</h3>
            <p className="text-gray-700">{room.amenities}</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Capacity</h3>
            <p className="text-gray-700">{room.capacity} person(s)</p>
          </div>
          
          <div className="mt-8">
            <a 
              href={`/bookings/new?roomId=${room.id}`} 
              className="w-full inline-block text-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              Book This Room
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}