const Nav = () => {
    return ( <>
     <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">Careely</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-600 hover:text-blue-600">Home</a>
              <a href="#" className="text-slate-600 hover:text-blue-600">Students</a>
              <a href="#" className="text-slate-600 hover:text-blue-600">Location</a>
              <a href="#" className="text-slate-600 hover:text-blue-600">Partners</a>
              <a href="#" className="text-slate-600 hover:text-blue-600">About Us</a>
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg font-semibold">
                Submit Interest Form
              </button>
            </div>
          </div>
        </div>
      </nav>
    </> );
}
 
export default Nav;