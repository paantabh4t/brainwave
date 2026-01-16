import logo from "../assets/icons/logo.png"
import map from "../assets/1522.png"
import threats from "../data/threats"
import { useState } from "react"


function TopBar() {
  const [open, setOpen] = useState(false)
  const [mapType, setMapType] = useState("Satellite")

  const maps = ["Satellite", "Terrain", "Heat Map"]

  return (
    <header className="h-14 bg-linear-to-r from-[#0f1621] via-[#13233d] to-[#0f1621] border-b border-blue-900/40 flex items-center justify-between px-6 text-sm relative">
      
      {/* Title */}
      <span className="text-gray-300 tracking-wide">
        Defence Surveillance Platform
      </span>

      {/* Map Selector */}
      <div className="relative">
        <button
          onClick={() => setOpen(prev => !prev)}
          className="
            flex items-center gap-2
            bg-[#0f1621]
            border border-blue-900/40
            px-3 py-1.5
            rounded-md
            text-gray-300
            hover:text-blue-400
            hover:bg-blue-900/20
            transition
          "
        >
          {mapType}
          <span className="text-xs">▼</span>
        </button>

        {/* Dropdown */}
        {open && (
          <div
            className="
              absolute right-0 mt-2 w-40
              bg-linear-to-b from-[#0f1621] via-[#0d1f36] to-[#0b1628]
              border border-blue-900/40
              rounded-md
              shadow-lg
              z-50
            "
          >
            {maps.map(type => (
              <div
                key={type}
                onClick={() => {
                  setMapType(type)
                  setOpen(false)
                }}
                className="
                  px-3 py-2
                  text-gray-300 text-sm
                  cursor-pointer
                  hover:bg-blue-900/30
                  hover:text-blue-400
                  transition
                "
              >
                {type}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}


function Sidebar({ showAlerts, setShowAlerts }) {
  const menu = [
    "Dashboard",
    "Alerts",
    "User Accounts",
    "System Logs",
  ]

  return (
    <aside className="
      w-44
      bg-linear-to-b from-[#0f1621] via-[#0d1f36] to-[#0b1628]
      border-r border-blue-900/40
      p-5
      shadow-[inset_-1px_0_0_rgba(59,130,246,0.15)]
    ">
      {/* Logo */}
      <div className="flex items-center gap-3 -mt-6 mb-6">
        <img
          src={logo}
          alt="AerialEye Logo"
          className="w-30 h-30 object-contain"
        />
      </div>

      {/* Menu */}
      <ul className="space-y-4 text-sm text-gray-300">
        {menu.map(item => (
          <li
            key={item}
            onClick={() => {
              if (item === "Alerts") {
                setShowAlerts(prev => !prev)
              }
            }}
            className={`
              cursor-pointer
              px-2 py-1 rounded-md
              transition
              hover:bg-blue-900/20
              ${item === "Alerts" && showAlerts
                ? "text-blue-400 bg-blue-900/30"
                : "hover:text-blue-400"}
            `}
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  )
}


function ThreatCard({ threat }) {
  return (
    <div className="bg-[#141c2b] p-3 rounded-lg border border-gray-700">
      <h3 className="font-medium">{threat.type}</h3>
      <p className="text-xs text-gray-400">
        Confidence: {threat.confidence}%
      </p>
      <p className="text-xs mt-1 text-red-400">
        Risk Level: {threat.risk}
      </p>
    </div>
  )
}


function ThreatPanel() {
  return (
    <aside
      className="
        w-96
        bg-linear-to-b from-[#0f1621] via-[#0d1f36] to-[#0b1628]
        border-l border-blue-900/40
        p-4
        overflow-y-auto
        shadow-[inset_1px_0_0_rgba(59,130,246,0.15)]
      "
    >
      <h2 className="font-semibold mb-4 text-blue-300 tracking-wide">
        Threats & Alerts
      </h2>

      <div className="space-y-4">
        {threats.map(threat => (
          <ThreatCard key={threat.id} threat={threat} />
        ))}
      </div>
    </aside>
  )
}



function HeatZone({ x, y }) {
  return (
    <div
      className="absolute"
      style={{ left: x, top: y }}
    >
      <div className="w-32 h-32 bg-red-600/30 rounded-full border border-red-500 animate-pulse" />
    </div>
  )
}


function MapView() {
  return (
    <div
      className="flex-1 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${map})` }}
    >
      <HeatZone x="30%" y="45%" />
      <HeatZone x="60%" y="30%" />
    </div>
  )
}


export default function Dashboard() {
  const [showAlerts, setShowAlerts] = useState(true)

  return (
    <div className="flex h-screen bg-[#0b1220] text-gray-200">
      <Sidebar
        showAlerts={showAlerts}
        setShowAlerts={setShowAlerts}
      />

      <div className="flex flex-col flex-1">
        <TopBar />

        <div className="flex flex-1 overflow-hidden relative">
          <MapView />

          {/* Sliding Threat Panel */}
          <div
            className={`
              absolute right-0 top-0 h-full
              transition-transform duration-500 ease-in-out
              ${showAlerts ? "translate-x-0" : "translate-x-full"}
            `}
          >
            <ThreatPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

