
import { NextResponse } from 'next/server';
import db from '../../../database.js';
import bcrypt from 'bcryptjs';
import { getSession, sessionOptions } from '../../../lib/iron.js';

export async function POST(req) {
  const { username, password } = await req.json();
  const session = await getSession();

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (!user) {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }

  session.user = {
    id: user.id,
    username: user.username,
  };
  await session.save();

  return NextResponse.json({ message: 'Login successful' }, { status: 200 });
}
