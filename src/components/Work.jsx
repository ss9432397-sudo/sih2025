import {  MapPin, Award, BookOpen, Target } from 'lucide-react';

const Work = () => {
    return ( <>
     <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-wide">Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Take Assessment</h3>
              <p className="text-slate-600">Complete our comprehensive aptitude and interest quiz</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Get Matched</h3>
              <p className="text-slate-600">Discover careers and colleges that fit your profile</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Find Locations</h3>
              <p className="text-slate-600">Explore opportunities in your preferred cities</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Launch Career</h3>
              <p className="text-slate-600">Connect with employers and start your journey</p>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Work;