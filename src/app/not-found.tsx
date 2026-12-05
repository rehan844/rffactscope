import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[900px] px-4 py-16 text-center sm:px-6">
        <h2 className="font-nastaliq text-3xl font-bold text-black">خبر نہیں ملی</h2>
        <p className="mt-3 font-naskh text-lg text-neutral-700">
          آپ جو صفحہ تلاش کر رہے ہیں وہ موجود نہیں ہے یا ہٹا دیا گیا ہے۔
        </p>
        <Link
          href="/"
          className="mt-6 inline-block bg-[#B80000] px-6 py-2.5 font-naskh font-semibold text-white hover:bg-[#990000]"
        >
          ہوم پر واپس جائیں
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
