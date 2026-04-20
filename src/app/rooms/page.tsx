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

export default async function RoomsPage({ searchParams }: { searchParams: Promise<{ checkIn?: string; checkOut?: string }> }) {
  const params = await searchParams;
  const { checkIn, checkOut } = params;
  
  // 获取所有房间
  const rooms = await prisma.room.findMany();
  
  // 筛选可预订的房间
  let availableRooms = rooms;
  if (checkIn && checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    
    // 对于每个房间，检查是否在指定日期范围内有预订
    availableRooms = await Promise.all(
      rooms.map(async (room) => {
        const existingBookings = await prisma.booking.findMany({
          where: {
            roomId: room.id,
            AND: [
              {
                checkOut: {
                  gt: checkInDate,
                },
              },
              {
                checkIn: {
                  lt: checkOutDate,
                },
              },
            ],
          },
        });
        
        return existingBookings.length === 0 ? room : null;
      })
    ).then(results => results.filter((room): room is Room => room !== null));
  }
  
  const floors = Array.from(new Set(availableRooms.map(room => room.floor))).sort((a, b) => a - b);

  const roomsByFloor = floors.map(floor => ({
    floor,
    rooms: availableRooms.filter(room => room.floor === floor)
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Rooms</h1>
      
      {checkIn && checkOut && (
        <div className="bg-blue-100 p-4 rounded-lg mb-8">
          <p className="text-blue-800">
            Showing available rooms from {new Date(checkIn).toLocaleDateString()} to {new Date(checkOut).toLocaleDateString()}
          </p>
        </div>
      )}
      
      {roomsByFloor.length > 0 ? (
        roomsByFloor.map(({ floor, rooms }) => (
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
                      {checkIn && checkOut && (
                        <a 
                          href={`/bookings/new?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}`} 
                          className="mt-2 inline-block px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                        >
                          Book Now
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4">No available rooms</h2>
          <p className="text-gray-600 mb-8">Try selecting different dates or view all rooms</p>
          <a href="/rooms" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            View All Rooms
          </a>
        </div>
      )}
    </div>
  );
}