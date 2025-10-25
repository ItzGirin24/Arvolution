
import { NextResponse } from 'next/server';
import db from '../../../database.js';

export async function POST(req) {
  const { name, email, phone, address, competitions, googleId } = await req.json();

  try {
    // competitions is an array, we need to handle multiple competitions
    if (competitions && competitions.length > 0) {
      for (const comp of competitions) {
        const stmt = db.prepare(
          'INSERT INTO registrations (name, email, phone, address, competition, google_id) VALUES (?, ?, ?, ?, ?, ?)'
        );
        stmt.run(name, email, phone, address, comp, googleId);
      }
    } else {
      // Fallback for single competition or no competition
      const stmt = db.prepare(
        'INSERT INTO registrations (name, email, phone, address, competition, google_id) VALUES (?, ?, ?, ?, ?, ?)'
      );
      stmt.run(name, email, phone, address, competitions || '', googleId);
    }

    return NextResponse.json({ message: 'Registration successful!' }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Registration failed.' }, { status: 500 });
  }
}
