import pool from '@/lib/db';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function KisiEkle({ searchParams }) {
  const params = await searchParams;
  const hata = params?.hata;

  async function kisiKaydet(formData) {
    'use server';

    const girilenSifre = formData.get('sifre');
    if (girilenSifre !== process.env.ADMIN_SIFRE) {
      redirect('/ekle?hata=1');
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

    const slug = ad
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    await pool.query(
      `INSERT INTO kisiler (slug, ad, kategori, meslek, dogum_tarihi, dogum_yeri, oduller, resim_url, ozet, biyografi)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [slug, ad, kategori, meslek, dogum_tarihi, dogum_yeri, oduller, resim_url, ozet, biyografi]
    );

    redirect('/');
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Yeni Biyografi Ekle</h1>
        <Link href="/" className="text-blue-600 hover:underline text-sm">
          ← Ana Sayfaya Dön
        </Link>
      </div>

      {hata === '1' && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          Hatalı yönetici şifresi! Kayıt eklenemedi.
        </div>
      )}

      <form action={kisiKaydet} className="space-y-4 bg-white p-6 rounded-xl shadow border">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <label className="block text-sm font-semibold text-amber-900 mb-1">
            Yönetici Şifresi *
          </label>
          <input
            type="password"
            name="sifre"
            required
            placeholder="Kayıt eklemek için yönetici şifresini girin"
            className="w-full border border-amber-300 rounded-lg p-2.5 bg-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Ad Soyad *</label>
          <input type="text" name="ad" required className="w-full border rounded-lg p-2.5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Kategori *</label>
            <select name="kategori" required className="w-full border rounded-lg p-2.5">
              <option value="Bilim">Bilim</option>
              <option value="Sanat">Sanat</option>
              <option value="Tarih">Tarih</option>
              <option value="Spor">Spor</option>
              <option value="Edebiyat">Edebiyat</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Meslek / Unvan *</label>
            <input type="text" name="meslek" required className="w-full border rounded-lg p-2.5" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Doğum / Vefat Tarihi</label>
            <input type="text" name="dogum_tarihi" placeholder="Örn: 1879 - 1955" className="w-full border rounded-lg p-2.5" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Doğum Yeri</label>
            <input type="text" name="dogum_yeri" className="w-full border rounded-lg p-2.5" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Önemli Ödüller / Başarılar</label>
          <input type="text" name="oduller" className="w-full border rounded-lg p-2.5" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Profil Fotoğrafı URL</label>
          <input type="url" name="resim_url" placeholder="https://..." className="w-full border rounded-lg p-2.5" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Kısa Özet *</label>
          <textarea name="ozet" rows="2" required className="w-full border rounded-lg p-2.5"></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Detaylı Biyografi *</label>
          <textarea name="biyografi" rows="6" required className="w-full border rounded-lg p-2.5"></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Biyografiyi Kaydet
        </button>
      </form>
    </main>
  );
}