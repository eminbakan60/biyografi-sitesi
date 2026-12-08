"use client";

import { useState } from "react";
import Link from "next/link";

export default function KisiListesi({ kisiler }) {
  const [arama, setArama] = useState("");
  const [seciliKategori, setSeciliKategori] = useState("Tümü");

  const kategoriler = ["Tümü", ...new Set(kisiler.map((k) => k.kategori))];

  const filtrelenmisKisiler = kisiler.filter((kisi) => {
    const aramaUyumu =
      kisi.ad.toLowerCase().includes(arama.toLowerCase()) ||
      kisi.meslek.toLowerCase().includes(arama.toLowerCase());
    const kategoriUyumu =
      seciliKategori === "Tümü" || kisi.kategori === seciliKategori;

    return aramaUyumu && kategoriUyumu;
  });

  return (
    <>
      <div className="mt-6 mb-8 flex flex-col sm:flex-row gap-4 justify-between">
        <input
          type="text"
          placeholder="İsim veya meslek ara (örn: Aziz, Biyokimyager)..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
          className="w-full sm:w-80 px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex gap-2 flex-wrap">
          {kategoriler.map((kat) => (
            <button
              key={kat}
              onClick={() => setSeciliKategori(kat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                seciliKategori === kat
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {filtrelenmisKisiler.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          Aramanıza uygun kişi bulunamadı.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtrelenmisKisiler.map((kisi) => (
            <div
              key={kisi.slug}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {kisi.dogum_tarihi}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {kisi.kategori}
                </span>
              </div>
              <h2 className="text-2xl font-bold mt-1">{kisi.ad}</h2>
              <p className="text-sm text-gray-500 mb-3">{kisi.meslek}</p>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                {kisi.ozet}
              </p>
              <Link
                href={`/kisi/${kisi.slug}`}
                className="inline-block text-sm font-medium text-blue-600 hover:underline"
              >
                Hayatını Oku →
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}