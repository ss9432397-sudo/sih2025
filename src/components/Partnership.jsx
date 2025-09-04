import {Users, Award, BookOpen, Target, Globe} from 'lucide-react';

const Partnership = () => {
    return ( <>
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-slate-600 mb-8">Trusted by Leading Organizations</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
              <div className="flex justify-center">
                <Globe className="w-16 h-16 text-slate-400" />
              </div>
              <div className="flex justify-center">
                <Award className="w-16 h-16 text-slate-400" />
              </div>
              <div className="flex justify-center">
                <Users className="w-16 h-16 text-slate-400" />
              </div>
              <div className="flex justify-center">
                <Target className="w-16 h-16 text-slate-400" />
              </div>
              <div className="flex justify-center">
                <BookOpen className="w-16 h-16 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </> );
}
 
export default Partnership;