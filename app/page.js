import pool from '@/lib/db';
import Link from 'next/link';
import KisiListesi from './KisiListesi';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const result = await pool.query('SELECT * FROM kisiler ORDER BY id DESC');
  const kisiler = result.rows;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Üst Başlık Alanı */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Biyografi Arşivi
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              Tarihe, bilime, sanata ve spora yön veren isimlerin hayat hikayeleri
            </p>
          </div>

          <Link
            href="/ekle"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-sm transition"
          >
            + Yeni Biyografi Ekle
          </Link>
        </div>
      </header>

      {/* Ana İçerik */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <KisiListesi kisiler={kisiler} />
      </main>
    </div>
  );
}