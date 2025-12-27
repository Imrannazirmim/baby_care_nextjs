import { NextResponse } from 'next/server';
import { createUser } from '@/models/User';
import { validatePassword, validateEmail, validateNID, validateContact } from '@/utils/validation';

export async function POST(request) {
  try {
    const body = await request.json();
    const { nid, name, email, contact, password } = body;

    // Validation
    const nidError = validateNID(nid);
    if (nidError) {
      return NextResponse.json({ error: nidError }, { status: 400 });
    }

    const emailError = validateEmail(email);
    if (emailError) {
      return NextResponse.json({ error: emailError }, { status: 400 });
    }

    const contactError = validateContact(contact);
    if (contactError) {
      return NextResponse.json({ error: contactError }, { status: 400 });
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      return NextResponse.json({ error: passwordError }, { status: 400 });
    }

    if (!name || name.length < 3) {
      return NextResponse.json({ error: 'Name must be at least 3 characters' }, { status: 400 });
    }

    // Create user
    await createUser({ nid, name, email, contact, password });

    return NextResponse.json(
      { message: 'User created successfully' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}