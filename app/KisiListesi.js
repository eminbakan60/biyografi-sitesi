'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function KisiListesi({ kisiler }) {
  const [arama, setArama] = useState('');
  const [seciliKategori, setSeciliKategori] = useState('Tümü');

  const kategoriler = ['Tümü', 'Bilim', 'Sanat', 'Tarih', 'Spor', 'Edebiyat'];

  const filtrelenmisKisiler = kisiler.filter((kisi) => {
    const aramaEslesmesi =
      kisi.ad.toLowerCase().includes(arama.toLowerCase()) ||
      kisi.meslek.toLowerCase().includes(arama.toLowerCase()) ||
      kisi.ozet.toLowerCase().includes(arama.toLowerCase());

    const kategoriEslesmesi =
      seciliKategori === 'Tümü' || kisi.kategori === seciliKategori;

    return aramaEslesmesi && kategoriEslesmesi;
  });

  return (
    <div>
      {/* Arama ve Kategori Filtreleri */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="İsim, meslek veya anahtar kelime ara..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex gap-2 overflow-x-auto pb-1">
          {kategoriler.map((kategori) => (
            <button
              key={kategori}
              onClick={() => setSeciliKategori(kategori)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                seciliKategori === kategori
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {kategori}
            </button>
          ))}
        </div>
      </div>

      {/* Biyografi Kartları */}
      {filtrelenmisKisiler.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
          <p className="text-gray-500">Arama kriterlerinize uygun biyografi bulunamadı.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrelenmisKisiler.map((kisi) => (
            <Link
              key={kisi.id}
              href={`/kisi/${kisi.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col"
            >
              {/* Kart Üst Görsel Alanı */}
              <div className="relative h-48 w-full bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                {kisi.resim_url ? (
                  <img
                    src={kisi.resim_url}
                    alt={kisi.ad}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/30 text-5xl font-bold select-none">
                    {kisi.ad.charAt(0)}
                  </div>
                )}

                <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-semibold shadow-sm">
                  {kisi.kategori}
                </span>
              </div>

              {/* Kart İçerik Alanı */}
              <div className="p-5 flex-1 flex flex-col">
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {kisi.ad}
                </h2>
                <p className="text-sm text-blue-600 font-medium mt-0.5 mb-3">
                  {kisi.meslek}
                </p>
                <p className="text-gray-600 text-sm line-clamp-3 flex-1">
                  {kisi.ozet}
                </p>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>{kisi.dogum_tarihi || 'Tarih belirtilmemiş'}</span>
                  <span className="text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                    Oku →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}