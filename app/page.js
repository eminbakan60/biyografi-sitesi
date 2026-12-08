import Link from "next/link";
import pool from "../lib/db";
import KisiListesi from "./KisiListesi";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { rows: kisiler } = await pool.query(
    "SELECT * FROM kisiler ORDER BY id DESC"
  );

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="border-b pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Biyografi Arşivi</h1>
            <p className="text-gray-600 mt-2">
              Tarihe ve bilime yön veren isimlerin hayat hikayeleri
            </p>
          </div>

          <Link
            href="/ekle"
            className="inline-block bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-blue-700 transition text-center"
          >
            + Yeni Kişi Ekle
          </Link>
        </header>

        <KisiListesi kisiler={kisiler} />
      </div>
    </main>
  );
}