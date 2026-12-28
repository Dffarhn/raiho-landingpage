import Article from "../../components/Article";
import { EMAIL, WHATSAPP } from "../../lib";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Raiho: email dan WhatsApp untuk dukungan, pertanyaan produk, atau umpan balik.",
  openGraph: {
    title: "Kontak Raiho",
    description: "Hubungi tim Raiho lewat email atau WhatsApp untuk bantuan dan pertanyaan.",
    url: `${siteUrl}/kontak`,
    type: "website",
  },
  alternates: { canonical: `${siteUrl}/kontak` },
};

export default function KontakPage() {
  return (
    <Article title="Kontak">
      <p>Punya pertanyaan, menemukan masalah, atau ingin mencoba Raiho? Tulis lewat salah satu ini. Balasan biasanya datang dalam 1–2 hari kerja.</p>
      <dl className="mt-10 divide-y divide-line border-y border-line">
        <div className="py-6">
          <dt className="text-secondary">Email</dt>
          <dd className="mt-1 break-all font-display text-2xl">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </dd>
        </div>
        <div className="py-6">
          <dt className="text-secondary">WhatsApp</dt>
          <dd className="mt-1 font-display text-2xl">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              0822 5350 3356
            </a>
          </dd>
        </div>
      </dl>
      <p>Kalau ada yang tidak berjalan, sebutkan versi Raiho, versi Windows, dan apa yang kamu lakukan sebelum masalahnya muncul.</p>
    </Article>
  );
}
