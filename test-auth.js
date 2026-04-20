const bcrypt = require('bcrypt');
const { PrismaClient } = require('./src/generated/prisma/client');

const prisma = new PrismaClient();

async function testAuth() {
  try {
    console.log('Testing authentication...');
    
    // Test 1: Find user by email
    const user = await prisma.user.findUnique({
      where: { email: 'test2@example.com' },
    });
    console.log('Found user:', user);
    
    if (!user) {
      console.log('User not found');
      return;
    }
    
    // Test 2: Verify password
    const password = 'password123';
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log('Password valid:', isPasswordValid);
    
    if (isPasswordValid) {
      console.log('Authentication successful!');
    } else {
      console.log('Authentication failed!');
    }
    
  } catch (error) {
    console.error('Error during authentication test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testAuth();