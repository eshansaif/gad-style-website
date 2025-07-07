// Loading component for the hero section
export default function HeroLoading() {
  return (
    <div className="w-full bg-white">
      <div className="hidden md:block">
        <div className="w-11/12 mx-auto h-[70vh] bg-white flex overflow-hidden">
          <div className="w-full md:w-[60%] h-full relative group overflow-hidden rounded-2xl mt-2 bg-gray-200 animate-pulse"></div>
          <div className="w-3/5 flex items-start mx-auto justify-between p-4 pr-0 gap-3 space-y-4">
            <div className="bg-gray-200 rounded-lg w-2/4 h-full animate-pulse"></div>
            <div className="bg-gray-200 rounded-lg w-2/4 h-full animate-pulse"></div>
          </div>
        </div>
      </div>
      <div className="md:hidden bg-white">
        <div className="w-full px-4 py-4 space-y-4">
          <div className="w-full h-[40vh] bg-gray-200 rounded-2xl animate-pulse"></div>
          <div className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}