const CTA = () => {
    return ( <>
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let's be a Part of Us
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Being an undergraduate and networking doesn't prevent you live knowing a great future. We're here to help you to know your skills, get connections, and a great career.
          </p>
          <div className="flex justify-center">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="px-6 py-3 rounded-l-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-300 border-slate-300 ring-blue-200"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-r-lg font-semibold">
              Join Us
            </button>
          </div>
        </div>
      </section>
    </> );
}
 
export default CTA;