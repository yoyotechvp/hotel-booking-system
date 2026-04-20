import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    if (!checkIn || !checkOut) {
      return NextResponse.json({ error: 'Check-in and check-out dates are required' }, { status: 400 });
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // 获取所有房间
    const rooms = await prisma.room.findMany();

    // 筛选可预订的房间
    const availableRooms = await Promise.all(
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
    ).then(results => results.filter((room): room is typeof rooms[0] => room !== null));

    return NextResponse.json({ rooms: availableRooms });
  } catch (error) {
    console.error('Error fetching available rooms:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}