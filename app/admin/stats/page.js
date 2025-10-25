import { getSession } from '../../../lib/iron.js';
import { redirect } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';

// --- Helper: Ikon SVG untuk UI yang lebih menarik ---
const LogoutIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const SaveIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

// --- Fungsi Server-side ---

async function getStats() {
  const statsPath = path.join(process.cwd(), 'data', 'stats.json');
  try {
    const statsData = fs.readFileSync(statsPath, 'utf8');
    return JSON.parse(statsData);
  } catch (error) {
    // Return default stats if file doesn't exist
    return [
      { label: "Peserta", value: "500+", icon: "👥" },
      { label: "Lomba", value: "6", icon: "🏆" },
      { label: "Hadiah", value: "50Jt+", icon: "💰" },
      { label: "Partner", value: "20+", icon: "🤝" },
    ];
  }
}

async function updateStats(formData) {
  'use server';

  const session = await getSession();
  if (!session.user) {
    throw new Error('Unauthorized');
  }

  const stats = [
    {
      label: "Peserta",
      value: formData.get('peserta') || "500+",
      icon: "👥"
    },
    {
      label: "Lomba",
      value: formData.get('lomba') || "6",
      icon: "🏆"
    },
    {
      label: "Hadiah",
      value: formData.get('hadiah') || "50Jt+",
      icon: "💰"
    },
    {
      label: "Partner",
      value: formData.get('partner') || "20+",
      icon: "🤝"
    },
  ];

  const statsPath = path.join(process.cwd(), 'data', 'stats.json');
  fs.writeFileSync(statsPath, JSON.stringify(stats, null, 2));

  return { success: true };
}

// --- Komponen Halaman (Server Component) ---

const AdminStatsPage = async () => {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  const stats = await getStats();

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">

        {/* Header Halaman */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Statistics
            </h1>
            <p className="text-gray-600 mt-1">
              Update the statistics displayed on the homepage
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/admin"
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300"
            >
              ← Back to Admin
            </Link>
            <Link
              href="/api/logout"
              className="group flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5"
            >
              <LogoutIcon />
              <span>Logout</span>
            </Link>
          </div>
        </div>

        {/* Form untuk Update Stats */}
        <div className="bg-white rounded-xl shadow-xl p-8">
          <form action={updateStats} className="space-y-6">

            {/* Peserta */}
            <div>
              <label htmlFor="peserta" className="block text-sm font-medium text-gray-700 mb-2">
                👥 Jumlah Peserta
              </label>
              <input
                type="text"
                id="peserta"
                name="peserta"
                defaultValue={stats[0]?.value || "500+"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder="e.g., 500+"
                required
              />
            </div>

            {/* Lomba */}
            <div>
              <label htmlFor="lomba" className="block text-sm font-medium text-gray-700 mb-2">
                🏆 Jumlah Lomba
              </label>
              <input
                type="text"
                id="lomba"
                name="lomba"
                defaultValue={stats[1]?.value || "6"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder="e.g., 6"
                required
              />
            </div>

            {/* Hadiah */}
            <div>
              <label htmlFor="hadiah" className="block text-sm font-medium text-gray-700 mb-2">
                💰 Total Hadiah
              </label>
              <input
                type="text"
                id="hadiah"
                name="hadiah"
                defaultValue={stats[2]?.value || "50Jt+"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder="e.g., 50Jt+"
                required
              />
            </div>

            {/* Partner */}
            <div>
              <label htmlFor="partner" className="block text-sm font-medium text-gray-700 mb-2">
                🤝 Jumlah Partner
              </label>
              <input
                type="text"
                id="partner"
                name="partner"
                defaultValue={stats[3]?.value || "20+"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder="e.g., 20+"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="group w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <SaveIcon />
                <span>Update Statistics</span>
              </button>
            </div>

          </form>

          {/* Preview Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-300 rounded-xl p-4 text-center"
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminStatsPage;
