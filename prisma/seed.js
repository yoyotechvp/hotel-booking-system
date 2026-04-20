const { PrismaClient } = require('../src/generated/prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const bcrypt = require('bcrypt');

const adapter = new PrismaBetterSqlite3({ url: './dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  // 创建测试用户
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.create({
    data: {
      name: 'Test User',
      email: 'test@example.com',
      password: hashedPassword,
    },
  });

  // 创建酒店
  const hotel = await prisma.hotel.create({
    data: {
      name: 'Grand Hotel',
      address: '123 Main Street, City Center',
      description: 'A luxurious hotel with modern amenities and excellent service.',
    },
  });

  // 创建房间类型和数据
  const roomTypes = [
    {
      type: 'Single',
      price: 100.0,
      capacity: 1,
      amenities: 'Wi-Fi, TV, Air Conditioning, Mini Bar',
      description: 'Comfortable single room with all basic amenities',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20single%20hotel%20room%20with%20comfortable%20bed%20and%20minimalist%20design&image_size=landscape_4_3'
    },
    {
      type: 'Double',
      price: 150.0,
      capacity: 2,
      amenities: 'Wi-Fi, TV, Air Conditioning, Mini Bar, Work Desk',
      description: 'Spacious double room with comfortable beds',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spacious%20double%20hotel%20room%20with%20two%20beds%20and%20modern%20furniture&image_size=landscape_4_3'
    },
    {
      type: 'Suite',
      price: 250.0,
      capacity: 4,
      amenities: 'Wi-Fi, TV, Air Conditioning, Mini Bar, Work Desk, Living Area',
      description: 'Luxurious suite with separate living area',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxurious%20hotel%20suite%20with%20separate%20living%20area%20and%20bedroom&image_size=landscape_4_3'
    }
  ];

  // 创建房间
  const rooms = [];
  for (let floor = 1; floor <= 3; floor++) {
    for (let roomNum = 1; roomNum <= 4; roomNum++) {
      const roomTypeIndex = (floor - 1) % roomTypes.length;
      const roomType = roomTypes[roomTypeIndex];
      
      const room = await prisma.room.create({
        data: {
          hotelId: hotel.id,
          roomNumber: `${floor}${roomNum.toString().padStart(2, '0')}`,
          floor,
          ...roomType
        },
      });
      rooms.push(room);
    }
  }

  console.log('Seed data created successfully!');
  console.log(`Created user: ${user.email}`);
  console.log(`Created hotel: ${hotel.name}`);
  console.log(`Created ${rooms.length} rooms`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });