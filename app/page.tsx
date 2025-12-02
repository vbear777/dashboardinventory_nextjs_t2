import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1f352d] to-[#586a5d] flex items-center justify-center">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Inventory Management
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Streamline your inventory, and optimize inventory 
            performance in one powerful dashboard, easy-to-use, 
            and powerful tracking. Stay ahead with live updates 
            and intelligent monitoring.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
            href="/sign-in"
            className="bg-[#586a5d] text-[#cdd1c3] px-8 py-3 rounded-lg font-semibold hover:bg-[#1f352d] transition-colors">
              Sign In
            </Link>
            <Link
            href="#"
            className="bg-white text-[#586a5d] px-8 py-3 rounded-lg font-semibold border-2 border-[#586a5d] hover:bg-[#1f352d] transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
