import Link from "next/link";

const FB = "https://www.facebook.com/Raufkipari";
const SISTER = "https://rehan844.github.io/lkfactscope/";

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t-4 border-[#B80000] bg-[#111] text-neutral-300">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-nastaliq text-2xl font-bold text-white uppercase">RF Factscope</p>
          <p className="mt-3 font-naskh text-sm leading-7 text-neutral-400">
            RF Factscope ایک اردو نیوز ویب سائٹ ہے جو پاکستان اور دنیا بھر کی تازہ ترین خبریں، تاریخ اور
            حقائق آسان اردو میں پیش کرتی ہے۔ ہمارا مقصد یہ ہے کہ قارئ اپنی زبان میں تاریخ اور حقائق
            سے براہ راست آگے بڑھے۔
          </p>
        </div>

        <div>
          <h3 className="font-naskh text-base font-bold text-white">رابطہ</h3>
          <ul className="mt-3 space-y-2 font-naskh text-sm">
            <li>
              <a
                href={FB}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 underline-offset-4 hover:text-white hover:underline"
              >
                فیس بک: راؤف کپاری
              </a>
            </li>
            <li>
              <a
                href={SISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 underline-offset-4 hover:text-white hover:underline"
              >
                ہماری بہن سائٹ: ایل کے فیکٹ اسکوپ
              </a>
            </li>
            <li>
              <Link href="/about" className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                ہمارے بارے میں
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-naskh text-base font-bold text-white">سیکشنز</h3>
          <ul className="mt-3 space-y-2 font-naskh text-sm">
            <li>
              <Link href="/?cat=Tareekh" className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                تاریخ
              </Link>
            </li>
            <li>
              <Link href="/?cat=Haqaiq" className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                حقائق
              </Link>
            </li>
            <li>
              <Link href="/?cat=Duniya" className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                دنیا
              </Link>
            </li>
            <li>
              <Link href="/?cat=Pakistan" className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                پاکستان
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-4 text-center font-naskh text-xs text-neutral-500">
        © 2026 RF Factscope
      </div>
    </footer>
  );
}
