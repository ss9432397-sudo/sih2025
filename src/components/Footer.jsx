import { Users, Award, Globe } from 'lucide-react';


const Footer = () => {
    return ( <>
     <footer className="bg-slate-900 text-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-400">Careely</h3>
              <p className="text-slate-300">
                Empowering careers and connecting talent with opportunity.
              </p>
              <div className="flex space-x-4">
                <Globe className="w-5 h-5" />
                <Users className="w-5 h-5" />
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Students</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-blue-400">What We Can Look</a></li>
                <li><a href="#" className="hover:text-blue-400">Finding a Student</a></li>
                <li><a href="#" className="hover:text-blue-400">How Student</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Partners</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-blue-400">Partnerships</a></li>
                <li><a href="#" className="hover:text-blue-400">Become a Partner</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-blue-400">Leadership</a></li>
                <li><a href="#" className="hover:text-blue-400">Careers</a></li>
                <li><a href="#" className="hover:text-blue-400">Work at Center</a></li>
                <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2025 Careely, Inc. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </> );
}
 
export default Footer;