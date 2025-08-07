import Image from "next/image"

const Topbar = () => {
  return (
    <header className="h-16 bg-white shadow px-6 flex items-center justify-between">
      <div className="text-lg font-semibold">Welcome, Rifat Rahman</div>
      <div className="flex gap-4 items-center">
        <span className="text-sm text-gray-500">VIP Level: V1</span>
        <Image fill src="/profile-icon.png" className="h-8 w-8 rounded-full" alt="Profile" />
      </div>
    </header>
  )
}

export default Topbar
