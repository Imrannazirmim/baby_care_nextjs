import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function getAllServices() {
  const client = await clientPromise;
  const db = client.db();
  return await db.collection('services').find({}).toArray();
}

export async function getServiceById(id) {
  const client = await clientPromise;
  const db = client.db();
  return await db.collection('services').findOne({ _id: new ObjectId(id) });
}

export async function initializeServices() {
  const client = await clientPromise;
  const db = client.db();
  
  const count = await db.collection('services').countDocuments();
  
  if (count === 0) {
    const services = [
      {
        name: 'Baby Care',
        slug: 'baby-care',
        description: 'Professional baby sitting and child care services',
        fullDescription: 'Our trained baby care professionals provide comprehensive care for infants and toddlers, ensuring their safety, comfort, and development.',
        pricePerHour: 150,
        pricePerDay: 2000,
        features: [
          'Experienced caregivers',
          'Child safety certified',
          'Play and learning activities',
          'Meal preparation',
          '24/7 availability'
        ],
        image: '/images/baby-care.jpg',
        createdAt: new Date()
      },
      {
        name: 'Elderly Care',
        slug: 'elderly-care',
        description: 'Compassionate care for senior citizens',
        fullDescription: 'Our elderly care specialists provide respectful and compassionate support for seniors, helping them maintain dignity and independence.',
        pricePerHour: 200,
        pricePerDay: 2500,
        features: [
          'Medical assistance',
          'Mobility support',
          'Medication management',
          'Companionship',
          'Daily activity assistance'
        ],
        image: '/images/elderly-care.jpg',
        createdAt: new Date()
      },
      {
        name: 'Sick People Care',
        slug: 'sick-care',
        description: 'Specialized care for patients recovering at home',
        fullDescription: 'Professional medical care support for patients recovering from illness or surgery in the comfort of their home.',
        pricePerHour: 250,
        pricePerDay: 3000,
        features: [
          'Trained medical assistants',
          'Post-surgery care',
          'Medication administration',
          'Health monitoring',
          'Emergency support'
        ],
        image: '/images/sick-care.jpg',
        createdAt: new Date()
      }
    ];
    
    await db.collection('services').insertMany(services);
  }
}