export default function Hero() {
  return (
    <main className="h-200 flex  flex-col md:flex-row items-center justify-center bg-white">
      
      {/* Left Side - Car Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-11 mt-0">
        <img 
          src="/car2.jpeg" 
          alt="Car" 
          className="rounded-2xl shadow-xl object-cover"
          height={1100}
          width={1100}
        />
      </div>

      {/* Right Side - Quote */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center p-18 m-0">
        <h1 className="text-xl md:text-5xl font-bold text-black leading-snug">
          "A journey of a thousand miles <br /> begins with a single step."
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-lg">
          Drive your dreams, embrace the journey, and let every road lead to a new adventure.
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition">
          Start Your Journey
        </button>
      </div>

    </main>
  );
}
