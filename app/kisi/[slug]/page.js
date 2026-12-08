import Link from "next/link";
import { redirect } from "next/navigation";
import pool from "../../../lib/db";

export const dynamic = "force-dynamic";

export default async function KisiDetay({ params }) {
  const { slug } = await params;
  const { rows } = await pool.query("SELECT * FROM kisiler WHERE slug = $1", [
    slug,
  ]);
  const kisi = rows[0];

  if (!kisi) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold mb-4">Kişi bulunamadı.</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          ← Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  async function kisiSil() {
    "use server";
    await pool.query("DELETE FROM kisiler WHERE slug = $1", [slug]);
    redirect("/");
  }

  const paragraflar = kisi.biyografi.split("\n\n");

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            ← Tüm Biyografilere Dön
          </Link>

          <form action={kisiSil}>
            <button
              type="submit"
              className="text-sm bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition cursor-pointer"
            >
              Kaydı Sil
            </button>
          </form>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <article className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <h1 className="text-3xl font-bold mb-2">{kisi.ad}</h1>
            <p className="text-gray-500 mb-6 border-b pb-4">{kisi.meslek}</p>

            <div className="space-y-4 text-gray-800 leading-relaxed">
              {paragraflar.map((paragraf, index) => (
                <p key={index}>{paragraf}</p>
              ))}
            </div>
          </article>

          <aside className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
            {kisi.resim_url && (
              <img
                src={kisi.resim_url}
                alt={kisi.ad}
                className="w-full h-56 object-cover rounded-lg mb-4"
              />
            )}
            <h2 className="text-lg font-bold border-b pb-3 mb-4">
              Kimlik Kartı
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-gray-500">Doğum / Vefat</dt>
                <dd className="font-medium">{kisi.dogum_tarihi}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Doğum Yeri</dt>
                <dd className="font-medium">{kisi.dogum_yeri}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Öne Çıkan Ödül</dt>
                <dd className="font-medium">{kisi.oduller}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}