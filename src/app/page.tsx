import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-4xl font-bold tracking-tight">Website Clones</h1>
      <p className="text-gray-400 text-lg text-center max-w-md">
        Pixel-perfect clones of Vercel and Stripe homepages built with Next.js, Tailwind CSS v4, and TypeScript.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/vercel"
          className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors text-center"
        >
          View Vercel Clone
        </Link>
        <Link
          href="/stripe"
          className="px-8 py-4 bg-[#635bff] text-white font-semibold rounded-lg hover:bg-[#4f46e5] transition-colors text-center"
        >
          View Stripe Clone
        </Link>
      </div>
    </main>
  );
}
