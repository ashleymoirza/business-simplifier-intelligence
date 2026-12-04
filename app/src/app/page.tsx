export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gray-950 p-8 text-white">
      <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-gray-900 shadow-lg">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="aspect-video w-full object-cover"
        >
          <source src="/build-demo.mp4" type="video/mp4" />
        </video>
      </div>
      <h1 className="text-center text-4xl font-bold">
        Business Simplifier Intelligence
      </h1>
      <a
        href="/dashboard"
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500"
      >
        Get Started
      </a>
      <footer className="mt-8 text-sm text-gray-500">
        © 2026 Business Simplifier Intelligence
      </footer>
    </main>
  );
}