import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { roomId, checkIn, checkOut } = await request.json();

    if (!roomId || !checkIn || !checkOut) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // 检查房间是否存在
    const room = await prisma.room.findUnique({
      where: { id: roomId },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    // 检查日期是否可用
    const existingBookings = await prisma.booking.findMany({
      where: {
        roomId,
        AND: [
          {
            checkOut: {
              gt: new Date(checkIn),
            },
          },
          {
            checkIn: {
              lt: new Date(checkOut),
            },
          },
        ],
      },
    });

    if (existingBookings.length > 0) {
      return NextResponse.json({ error: 'Room is not available for the selected dates' }, { status: 400 });
    }

    // 创建预订
    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        roomId,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        status: 'confirmed',
      },
    });

    return NextResponse.json({ message: 'Booking created successfully', booking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}