const Testimonial = () => {
    return ( <>
    <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face" alt="Lauren Warren" className="w-64 h-64 rounded-full object-cover"/>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-amber-500 font-semibold text-sm uppercase tracking-wide">Testimonial</span>
              <blockquote className="text-xl text-slate-700 italic">
                "Careely gave me hope the opportunity to learn, make connections, and build a career. But, even after got out what you put into it."
              </blockquote>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Leela</p>
                <p className="text-slate-600">Manager at Leela house</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Testimonial;