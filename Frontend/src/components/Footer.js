import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-6 text-sm">
          <Link to="/" className="hover:text-white">Home</Link>
        <Link to="/Events" className="hover:text-white">Events</Link>
          <Link to="/FetchExhibitor" className="hover:text-white">Exhibitors</Link>
        </div>

        <div className="text-sm opacity-70">
          © {new Date().getFullYear()} EventSphere. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
