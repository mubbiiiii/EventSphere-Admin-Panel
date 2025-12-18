import { useState, useEffect, useRef } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { Calendar, Users, Store, LayoutGrid, ChevronDown, Menu, X, LogOut } from "lucide-react"
import { jwtDecode } from "jwt-decode"

export default function ProfessionalNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [loggedUser, setLoggedUser] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const dropdownRef = useRef(null)

  const adminGroups = [
    {
      title: "Events",
      icon: Calendar,
      items: [
        { label: "All Events", path: "/Events" },
        { label: "Create Event", path: "/AddEvent" },
      ],
    },
    {
      title: "Exhibitors",
      icon: Store,
      items: [
        { label: "All Exhibitors", path: "/FetchExhibitor" },
      ],
    },
    {
      title: "Venues",
      icon: LayoutGrid,
      items: [
        { label: "Venue List", path: "/VenueList" },
        { label: "Add Venue", path: "/AddVenue" },
        { label: "Approve Booth", path: "/ApproveBooth" },
      ],
    },
  ]

  const exhibitorGroups = [
    {
      title: "Events",
      icon: Calendar,
      items: [
        { label: "All Events", path: "/Events" },
      ],
    },
    {
      title: "Venues",
      icon: LayoutGrid,
      items: [
        { label: "Booth Directory", path: "/BoothDirectory" },
      ],
    },
  ]

  const groupsToUse = loggedUser?.role === "admin" ? adminGroups : exhibitorGroups

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      const decoded = jwtDecode(token)
      setLoggedUser({
        email: decoded.email,
        role: decoded.role || "user",
        profileImage: decoded.profileImage
          ? `http://localhost:5000/uploads/profile/${decoded.profileImage}`
          : `http://localhost:5000/uploads/profile/default-user.png`,
      })
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpenDropdown(null)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location])

  const logout = () => {
    localStorage.clear()
    navigate("/")
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 shadow-lg" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            <div className="flex items-center gap-6">
              <Link to="/Dashboard" className="flex items-center gap-2">
                <span className="text-xl font-bold text-blue-600">EventSphere</span>
              </Link>

              <div className="hidden lg:flex items-center gap-1">
                {groupsToUse.map((group, idx) => {
                  const Icon = group.icon
                  return (
                    <div key={idx} className="relative" ref={openDropdown === idx ? dropdownRef : null}>
                      <button onClick={() => setOpenDropdown(openDropdown === idx ? null : idx)} className="flex gap-2 px-4 py-2 text-sm hover:bg-gray-50 rounded-lg">
                        <Icon className="w-4 h-4" /> {group.title} <ChevronDown className={`w-4 h-4 ${openDropdown === idx && "rotate-180"}`} />
                      </button>

                      {openDropdown === idx && (
                        <div className="absolute top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2">
                          {group.items.map((item) => (
                            <Link key={item.label} to={item.path} className={`block px-4 py-3 text-sm hover:bg-gray-50 ${isActive(item.path) && "bg-blue-50 text-blue-600"}`} onClick={() => setOpenDropdown(null)}>
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {loggedUser && (
                <div className="hidden md:flex items-center gap-3 pr-4">
                  <img src={loggedUser.profileImage} alt="profile" className="w-9 h-9 rounded-full object-cover border" />
                  <div className="text-xs leading-tight text-right">
                    <p className="font-semibold">{loggedUser.email}</p>
                    <p className="text-gray-500">{loggedUser.role}</p>
                  </div>
                </div>
              )}

              <button onClick={logout} className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm">
                <LogOut className="w-4 h-4" /> Logout
              </button>

              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t bg-white p-4 space-y-3">
            {loggedUser && (
              <div className="flex items-center gap-3 p-2 rounded-lg">
                <img src={loggedUser.profileImage} className="w-10 h-10 rounded-full object-cover border" />
                <div>
                  <p className="font-semibold">{loggedUser.email}</p>
                  <p className="text-gray-500 text-sm">{loggedUser.role}</p>
                </div>
              </div>
            )}

            <Link to="/Dashboard" className={`block px-4 py-3 rounded-lg ${isActive("/Dashboard") && "bg-blue-50 text-blue-600"}`}>
              Dashboard
            </Link>

            {groupsToUse.map((group) => (
              <div key={group.title}>
                <p className="px-2 text-xs text-gray-500 uppercase">{group.title}</p>
                {group.items.map((item) => (
                  <Link key={item.label} to={item.path} className={`block px-4 py-3 rounded-lg ${isActive(item.path) && "bg-blue-50 text-blue-600"}`}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}

            <button onClick={logout} className="w-full px-4 py-3 bg-red-600 text-white rounded-lg text-sm">
              Logout
            </button>
          </div>
        )}
      </nav>

    </>
  )
}
