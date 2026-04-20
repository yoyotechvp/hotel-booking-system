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

export default async function RoomsPage() {
  const rooms = await prisma.room.findMany();
  const floors = Array.from(new Set(rooms.map(room => room.floor))).sort((a, b) => a - b);

  const roomsByFloor = floors.map(floor => ({
    floor,
    rooms: rooms.filter(room => room.floor === floor)
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Rooms</h1>
      
      {roomsByFloor.map(({ floor, rooms }) => (
        <div key={floor} className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Floor {floor}</h2>
          <div className="bg-gray-100 p-6 rounded-lg">
            <div className="grid grid-cols-4 gap-4">
              {rooms.map((room) => (
                <div key={room.id} className="bg-white p-4 rounded-md shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-center">
                    <div className="font-bold text-lg mb-2">{room.roomNumber}</div>
                    <div className="text-sm text-gray-600 mb-1">{room.type}</div>
                    <div className="text-sm font-semibold">${room.price}/night</div>
                    <a 
                      href={`/rooms/${room.id}`} 
                      className="mt-2 inline-block text-blue-600 hover:underline text-sm"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}