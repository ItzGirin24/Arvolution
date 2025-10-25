import { NextResponse } from 'next/server';
import { getSession } from '../../../../../lib/iron.js';
import db from '../../../../../database.js';

export async function DELETE(req, { params }) {
  try {
    const session = await getSession();

    if (!session.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Delete the registration
    const stmt = db.prepare('DELETE FROM registrations WHERE id = ?');
    const result = stmt.run(id);

    if (result.changes === 0) {
      return NextResponse.json({ message: 'Registration not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Registration deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Failed to delete registration' }, { status: 500 });
  }
}
