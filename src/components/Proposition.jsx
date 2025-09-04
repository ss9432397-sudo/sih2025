const Proposition = () => {
    return ( <>
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-amber-500 font-semibold text-sm uppercase tracking-wide">Partners</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Participate to <span className="text-blue-600">Find</span> New <span className="text-blue-600">Talent</span>
              </h2>
              <p className="text-lg text-slate-600">
                Sourcing forward-thinking business leaders built by us for professional success.
              </p>
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold">
                Read More
              </button>
            </div>
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=300&fit=crop&crop=faces" alt="Business Meeting" className="w-64 h-64 rounded-full object-cover"/>
              </div>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Proposition;