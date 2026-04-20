import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export default async function BookingsPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    redirect('/auth');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    redirect('/auth');
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: user.id },
    include: {
      room: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Bookings</h1>
      
      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold mb-4">No bookings yet</h2>
          <a href="/rooms" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Book a Room
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{booking.room.roomNumber}</h3>
                  <p className="text-gray-600">{booking.room.type} Room</p>
                  <p className="text-gray-600">Floor {booking.room.floor}</p>
                </div>
                <div>
                  <p className="mb-2"><span className="font-medium">Check-in:</span> {new Date(booking.checkIn).toLocaleDateString()}</p>
                  <p><span className="font-medium">Check-out:</span> {new Date(booking.checkOut).toLocaleDateString()}</p>
                </div>
                <div className="flex flex-col justify-between">
                  <p className="font-bold text-lg">${booking.room.price}/night</p>
                  <p className={`font-medium ${booking.status === 'confirmed' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {booking.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}