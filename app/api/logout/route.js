
import { getSession } from '../../../lib/iron.js';
import { NextResponse } from 'next/server';

export async function GET(req) {
  const session = await getSession();
  session.destroy();
  return NextResponse.redirect(new URL('/login', req.url));
}
