import pool from '@/lib/db';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export default async function KisiDuzenle({ params, searchParams }) {
  const { slug } = await params;
  const queryParams = await searchParams;
  const hata = queryParams?.hata;

  const result = await pool.query('SELECT * FROM kisiler WHERE slug = $1', [slug]);
  const kisi = result.rows[0];

  if (!kisi) {
    notFound();
  }

  async function kisiGuncelle(formData) {
    'use server';

    const girilenSifre = formData.get('sifre');
    if (girilenSifre !== process.env.ADMIN_SIFRE) {
      redirect(`/duzenle/${slug}?hata=1`);
    }

    const ad = formData.get('ad');
    const kategori = formData.get('kategori');
    const meslek = formData.get('meslek');
    const dogum_tarihi = formData.get('dogum_tarihi');
    const dogum_yeri = formData.get('dogum_yeri');
    const oduller = formData.get('oduller');
    const resim_url = formData.get('resim_url');
    const ozet = formData.get('ozet');
    const biyografi = formData.get('biyografi');

    await pool.query(
      `UPDATE kisiler
       SET ad = $1, kategori = $2, meslek = $3, dogum_tarihi = $4,
           dogum_yeri = $5, oduller = $6, resim_url = $7, ozet = $8, biyografi = $9
       WHERE slug = $10`,
      [ad, kategori, meslek, dogum_tarihi, dogum_yeri, oduller, resim_url, ozet, biyografi, slug]
    );

    redirect(`/kisi/${slug}`);
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Biyografiyi Düzenle</h1>
        <Link href={`/kisi/${slug}`} className="text-blue-600 hover:underline text-sm">
          ← İptal Et ve Dön
        </Link>
      </div>

      {hata === '1' && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          Hatalı yönetici şifresi! Değişiklikler kaydedilmedi.
        </div>
      )}

      <form action={kisiGuncelle} className="space-y-4 bg-white p-6 rounded-xl shadow border">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <label className="block text-sm font-semibold text-amber-900 mb-1">
            Yönetici Şifresi *
          </label>
          <input
            type="password"
            name="sifre"
            required
            placeholder="Güncellemek için yönetici şifresini girin"
            className="w-full border border-amber-300 rounded-lg p-2.5 bg-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Ad Soyad *</label>
          <input
            type="text"
            name="ad"
            defaultValue={kisi.ad}
            required
            className="w-full border rounded-lg p-2.5"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Kategori *</label>
            <select
              name="kategori"
              defaultValue={kisi.kategori}
              required
              className="w-full border rounded-lg p-2.5"
            >
              <option value="Bilim">Bilim</option>
              <option value="Sanat">Sanat</option>
              <option value="Tarih">Tarih</option>
              <option value="Spor">Spor</option>
              <option value="Edebiyat">Edebiyat</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Meslek / Unvan *</label>
            <input
              type="text"
              name="meslek"
              defaultValue={kisi.meslek}
              required
              className="w-full border rounded-lg p-2.5"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Doğum / Vefat Tarihi</label>
            <input
              type="text"
              name="dogum_tarihi"
              defaultValue={kisi.dogum_tarihi || ''}
              className="w-full border rounded-lg p-2.5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Doğum Yeri</label>
            <input
              type="text"
              name="dogum_yeri"
              defaultValue={kisi.dogum_yeri || ''}
              className="w-full border rounded-lg p-2.5"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Önemli Ödüller / Başarılar</label>
          <input
            type="text"
            name="oduller"
            defaultValue={kisi.oduller || ''}
            className="w-full border rounded-lg p-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Profil Fotoğrafı URL</label>
          <input
            type="url"
            name="resim_url"
            defaultValue={kisi.resim_url || ''}
            className="w-full border rounded-lg p-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Kısa Özet *</label>
          <textarea
            name="ozet"
            rows="2"
            defaultValue={kisi.ozet}
            required
            className="w-full border rounded-lg p-2.5"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Detaylı Biyografi *</label>
          <textarea
            name="biyografi"
            rows="6"
            defaultValue={kisi.biyografi}
            required
            className="w-full border rounded-lg p-2.5"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-medium py-3 rounded-lg hover:bg-emerald-700 transition"
        >
          Değişiklikleri Kaydet
        </button>
      </form>
    </main>
  );
}