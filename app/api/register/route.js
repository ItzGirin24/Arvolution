
import { NextResponse } from 'next/server';
import db from '../../../database.js';

export async function POST(req) {
  const { name, email, phone, address, competition } = await req.json();

  try {
    const stmt = db.prepare(
      'INSERT INTO registrations (name, email, phone, address, competition) VALUES (?, ?, ?, ?, ?)'
    );
    stmt.run(name, email, phone, address, competition);
    return NextResponse.json({ message: 'Registration successful!' }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Registration failed.' }, { status: 500 });
  }
}
