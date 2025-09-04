import { MapPin, Award, BookOpen, Target } from 'lucide-react';
const Features = () => {
    return ( <>
    <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center mx-auto">
                <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&h=300&fit=crop&crop=face" alt="Students" className="w-64 h-64 rounded-full object-cover"/>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-amber-500 font-semibold text-sm uppercase tracking-wide">Student</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Having <span className="text-blue-600">Access</span> to Life-Long <span className="text-blue-600">Career</span>
              </h2>
              <p className="text-lg text-slate-600">
                Start one year of training and meaningful connections. We'll create the career you want.
              </p>
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold">
                Read More
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Aptitude Quiz</h3>
              <p className="text-slate-600">Discover your strengths and interests</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-indigo-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">College Finder</h3>
              <p className="text-slate-600">Find the perfect educational match</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Career Maps</h3>
              <p className="text-slate-600">Navigate your professional journey</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Scholarship Alerts</h3>
              <p className="text-slate-600">Stay updated on funding opportunities</p>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Features;