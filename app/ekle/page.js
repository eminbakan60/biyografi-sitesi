import Link from "next/link";
import { redirect } from "next/navigation";
import pool from "../../lib/db";

function slugOlustur(metin) {
  const trMap = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
    ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
  };
  return metin
    .split("")
    .map((harf) => trMap[harf] || harf)
    .join("")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function KisiEkle() {
  async function kisiKaydet(formData) {
    "use server";

    const ad = formData.get("ad");
    const kategori = formData.get("kategori");
    const meslek = formData.get("meslek");
    const dogum_tarihi = formData.get("dogum_tarihi");
    const dogum_yeri = formData.get("dogum_yeri");
    const oduller = formData.get("oduller");
    const resim_url = formData.get("resim_url");
    const ozet = formData.get("ozet");
    const biyografi = formData.get("biyografi");
    const slug = slugOlustur(ad);

    await pool.query(
      `INSERT INTO kisiler (slug, ad, kategori, meslek, dogum_tarihi, dogum_yeri, oduller, resim_url, ozet, biyografi)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [slug, ad, kategori, meslek, dogum_tarihi, dogum_yeri, oduller, resim_url, ozet, biyografi]
    );

    redirect("/");
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold">Yeni Biyografi Ekle</h1>
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            ← Vazgeç ve Dön
          </Link>
        </div>

        <form action={kisiKaydet} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Ad Soyad *</label>
              <input
                type="text"
                name="ad"
                required
                placeholder="Örn: Halil İnalcık"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Kategori *</label>
              <input
                type="text"
                name="kategori"
                required
                placeholder="Örn: Tarihçiler, Bilim İnsanları"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Meslek / Unvan *</label>
              <input
                type="text"
                name="meslek"
                required
                placeholder="Örn: Tarihçi ve Akademisyen"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Fotoğraf URL (İsteğe Bağlı)</label>
              <input
                type="url"
                name="resim_url"
                placeholder="https://..."
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Doğum / Vefat Tarihi</label>
              <input
                type="text"
                name="dogum_tarihi"
                placeholder="Örn: 1916 - 2016"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Doğum Yeri</label>
              <input
                type="text"
                name="dogum_yeri"
                placeholder="Örn: İstanbul"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Öne Çıkan Ödüller</label>
            <input
              type="text"
              name="oduller"
              placeholder="Örn: Cumhurbaşkanlığı Kültür ve Sanat Büyük Ödülü"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Kısa Özet *</label>
            <textarea
              name="ozet"
              required
              rows="2"
              placeholder="1-2 cümlelik tanıtım yazısı..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Detaylı Biyografi *</label>
            <textarea
              name="biyografi"
              required
              rows="6"
              placeholder="Paragraflar arasında bir boş satır bırakarak yazabilirsin..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Veritabanına Kaydet
          </button>
        </form>
      </div>
    </main>
  );
}