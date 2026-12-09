import pool from '@/lib/db';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export default async function KisiDetay({ params, searchParams }) {
  const { slug } = await params;
  const queryParams = await searchParams;
  const hata = queryParams?.hata;

  const result = await pool.query('SELECT * FROM kisiler WHERE slug = $1', [slug]);
  const kisi = result.rows[0];

  if (!kisi) {
    notFound();
  }

  async function kisiSil(formData) {
    'use server';

    const girilenSifre = formData.get('sifre');
    if (girilenSifre !== process.env.ADMIN_SIFRE) {
      redirect(`/kisi/${slug}?hata=1`);
    }

    await pool.query('DELETE FROM kisiler WHERE slug = $1', [slug]);
    redirect('/');
  }

  return (
    <main className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <Link href="/" className="text-blue-600 hover:underline text-sm">
          ← Tüm Biyografilere Dön
        </Link>

        <Link
          href={`/duzenle/${slug}`}
          className="bg-amber-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-amber-600 transition"
        >
          Biyografiyi Düzenle
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow border">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold mb-3">
            {kisi.kategori}
          </span>
          <h1 className="text-3xl font-bold mb-2">{kisi.ad}</h1>
          <p className="text-gray-600 font-medium mb-6">{kisi.meslek}</p>

          <div className="prose max-w-none text-gray-800 leading-relaxed whitespace-pre-line">
            {kisi.biyografi}
          </div>
        </div>

        <aside className="bg-white p-6 rounded-xl shadow border h-fit">
          {kisi.resim_url && (
            <img
              src={kisi.resim_url}
              alt={kisi.ad}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />
          )}

          <h2 className="text-lg font-bold border-b pb-3 mb-4">Kimlik Kartı</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Doğum / Vefat</dt>
              <dd className="font-medium">{kisi.dogum_tarihi || '-'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Doğum Yeri</dt>
              <dd className="font-medium">{kisi.dogum_yeri || '-'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Ödüller</dt>
              <dd className="font-medium">{kisi.oduller || '-'}</dd>
            </div>
          </dl>

          <form action={kisiSil} className="mt-6 pt-4 border-t space-y-2">
            {hata === '1' && (
              <p className="text-xs text-red-600 font-medium">
                Hatalı şifre! Silme işlemi iptal edildi.
              </p>
            )}
            <input
              type="password"
              name="sifre"
              required
              placeholder="Silmek için yönetici şifresi"
              className="w-full border rounded-lg p-2 text-sm"
            />
            <button
              type="submit"
              className="w-full bg-red-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-red-700 transition"
            >
              Kaydı Sil
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}