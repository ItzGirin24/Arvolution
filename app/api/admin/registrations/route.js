import { NextResponse } from 'next/server';
import { getSession } from '../../../../lib/iron.js';
import db from '../../../../database.js';

export async function GET() {
  try {
    const session = await getSession();

    if (!session.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const registrations = db.prepare('SELECT * FROM registrations ORDER BY id DESC').all();
    return NextResponse.json(registrations, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Failed to fetch registrations' }, { status: 500 });
  }
}
