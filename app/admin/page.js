'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// --- Helper: Ikon SVG untuk UI yang lebih menarik ---
// (Ini hanya komponen biasa, tidak memerlukan 'use client')

const LogoutIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const EmailIcon = () => (
  <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
    <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

// --- Komponen Halaman (Client Component) ---

const AdminPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await fetch('/api/admin/registrations');
      if (!res.ok) throw new Error('Failed to fetch registrations');
      const data = await res.json();
      setRegistrations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus pendaftaran ini?')) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/delete-registration/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete registration');

      // Remove from local state
      setRegistrations(registrations.filter(reg => reg.id !== id));
    } catch (err) {
      alert('Gagal menghapus pendaftaran: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button
            onClick={fetchRegistrations}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    // Latar belakang halaman
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">

        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
            <Link
              href="/admin/stats"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 text-center"
            >
              Manage Stats
            </Link>
            <Link
              href="/api/logout"
              className="group flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5"
            >
              <LogoutIcon />
              <span>Logout</span>
            </Link>
          </div>
        </div>

        {/* Konten Utama (Card) */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">

          {/* Header Card */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-700">Registrations</h2>
            <p className="text-sm text-gray-500 mt-1">
              Total {registrations.length} peserta terdaftar.
            </p>
          </div>
          
          {/* Kontainer Data Responsif
            - "hidden md:block" -> Tampilkan tabel HANYA di desktop (medium dan lebih besar)
            - "block md:hidden" -> Tampilkan daftar kartu HANYA di mobile (medium dan lebih kecil)
          */}

          {/* Tampilan TABEL (Desktop) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Address</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Competition</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Waktu Pendaftaran</th>
                  <th className="py-3 px-5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="py-4 px-5 text-sm text-gray-700">{reg.id}</td>
                    <td className="py-4 px-5 text-sm text-gray-900 font-medium">{reg.name}</td>
                    <td className="py-4 px-5 text-sm text-gray-700">{reg.email}</td>
                    <td className="py-4 px-5 text-sm text-gray-700">{reg.phone}</td>
                    <td className="py-4 px-5 text-sm text-gray-700 truncate max-w-xs">{reg.address}</td>
                    <td className="py-4 px-5 text-sm">
                      <span className="px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {reg.competition}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-sm text-gray-700">
                      {reg.created_at ? new Date(reg.created_at).toLocaleString('id-ID') : '-'}
                    </td>
                    <td className="py-4 px-5 text-sm">
                      <button
                        onClick={() => handleDelete(reg.id)}
                        className="text-red-600 hover:text-red-900 font-medium"
                        disabled={deletingId === reg.id}
                      >
                        {deletingId === reg.id ? 'Menghapus...' : 'Hapus'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tampilan KARTU (Mobile) */}
          <div className="block md:hidden p-4 space-y-4 bg-gray-50">
            {registrations.map((reg) => (
              <div key={reg.id} className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
                {/* Header Kartu */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <UserIcon />
                    <span className="font-bold text-lg text-gray-800">{reg.name}</span>
                  </div>
                  <span className="text-xs font-medium text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    {reg.competition}
                  </span>
                </div>
                {/* Detail Kartu */}
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center">
                    <EmailIcon />
                    {reg.email}
                  </p>
                  <p className="flex items-center">
                    <PhoneIcon />
                    {reg.phone}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    <strong>ID:</strong> {reg.id} | <strong>Alamat:</strong> {reg.address} | <strong>Waktu:</strong> {reg.created_at ? new Date(reg.created_at).toLocaleString('id-ID') : '-'}
                  </p>
                  <div className="mt-2">
                    <button
                      onClick={() => handleDelete(reg.id)}
                      className="text-red-600 hover:text-red-900 font-medium text-sm"
                      disabled={deletingId === reg.id}
                    >
                      {deletingId === reg.id ? 'Menghapus...' : 'Hapus'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminPage;