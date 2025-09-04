import shubham from "../../public/shubham.jpg"

const Hero = () => {
    return ( <>
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900">
                  Start a <span className="text-blue-600">Career</span>,
                  <br />
                  Hire a <span className="text-blue-600">Star</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 max-w-lg">
                  We bring talented young adults and top companies together to launch careers, secure locations, and build community.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg">
                  Start Career Quiz
                </button>
                <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold">
                  Browse Colleges Near Me
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <img src={shubham} alt="Professional" className="w-24 h-24 rounded-full object-cover"/>
                  </div>
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full"></div>
                </div>
                <div className="space-y-6 mt-8">
                  <div className="w-28 h-28 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full"></div>
                  <div className="w-36 h-36 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
                    <img src={shubham} alt="Professional" className="w-28 h-28 rounded-full object-cover"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Hero;