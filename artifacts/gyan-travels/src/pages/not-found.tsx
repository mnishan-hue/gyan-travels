export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center" style={{ background: "#101F1C" }}>
      <div className="text-center">
        <h1 className="text-6xl font-black text-white mb-4">404</h1>
        <p className="text-[#F5F2EC]/70 text-xl mb-8">Page not found</p>
        <a href="/" className="text-[#D9B77A] hover:text-[#EBD3A5] transition-colors underline">
          Back to Home
        </a>
      </div>
    </div>
  );
}
