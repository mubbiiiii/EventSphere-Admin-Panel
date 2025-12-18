import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
    const { pathname } = useLocation();
    const hide = pathname === "/" || pathname === "/signup";

    return (
        <div className="flex flex-col min-h-screen">
            {!hide && <Navbar />}

            <main className={`${!hide ? "pt-[64px]" : ""} flex-1`}>
                <Outlet />
            </main>

            {!hide && <Footer />}
        </div>
    );
}
