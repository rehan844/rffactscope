import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: "ہمارے بارے میں | RF Factscope",
  description:
    "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
  openGraph: {
    title: "RF Factscope",
    description:
      "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
    type: "website",
    siteName: "RF Factscope",
    locale: "ur_PK",
  },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[900px] px-4 py-8 sm:px-6">
        <h2 className="font-nastaliq text-3xl font-bold text-black">ہمارے بارے میں</h2>
        <div className="mt-4 space-y-4 font-naskh text-[17px] leading-9 text-neutral-800">
          <p>
            RF Factscope ایک اردو نیوز ویب سائٹ ہے جس کا مقصد پاکستان اور دنیا بھر کی تازہ ترین خبریں، تاریخ
            اور حقائق کو آسان اردو میں قارئ تک پہنچانا ہے۔ ہماری پہچان یہ ہے: “تاریخ، حقائق اور دنیا بھر کے
            واقعات، آسان اردو میں۔”
          </p>
          <p>
            یہاں ہم پاکستان کے اہم واقعات، دنیا بھر کی کشیدگی، تاریخی پس منظر اور حقیقی معلومات کو ایک ہی
            جگہ پر پیش کرتے ہیں۔ ہر خبر کے ساتھ ہم اس کا اصل ذریعہ بھی درج کرتے ہیں تاکہ قارئ خود
            تصدیق کر سکے۔
          </p>
          <p>
            ہم اپنے قارئیوں کو تاریخ اور حقائق کے بارے میں سادہ اردو میں معلومات فراہم کرنے کے لیے مصمم
            ہیں۔ آپ ہمارے فیس بک پیجے سے رابطہ کر سکتے ہیں۔
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://www.facebook.com/Raufkipari"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#B80000] px-5 py-2.5 font-naskh font-semibold text-white hover:bg-[#990000]"
          >
            فیس بک پر دیکھیں
          </a>
          <a
            href="https://rehan844.github.io/lkfactscope/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#B80000] px-5 py-2.5 font-naskh font-semibold text-[#B80000] hover:bg-[#B80000] hover:text-white"
          >
            ایل کے فیکٹ اسکوپ
          </a>
          <Link
            href="/"
            className="border border-neutral-300 px-5 py-2.5 font-naskh font-semibold text-black hover:border-[#B80000] hover:text-[#B80000]"
          >
            تازہ ترین خبریں
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
