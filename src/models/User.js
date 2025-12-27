import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';

export async function createUser(userData) {
  const client = await clientPromise;
  const db = client.db();
  
  const existingUser = await db.collection('users').findOne({ 
    email: userData.email 
  });
  
  if (existingUser) {
    throw new Error('User already exists');
  }
  
  const hashedPassword = await bcrypt.hash(userData.password, 12);
  
  const result = await db.collection('users').insertOne({
    ...userData,
    password: hashedPassword,
    createdAt: new Date(),
  });
  
  return result;
}

export async function findUserByEmail(email) {
  const client = await clientPromise;
  const db = client.db();
  return await db.collection('users').findOne({ email });
}

export async function verifyPassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}