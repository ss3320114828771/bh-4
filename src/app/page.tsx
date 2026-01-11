import React from "react";

const Home = () => {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* ===== HERO SECTION ===== */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-4xl md:text-6xl font-bold text-green-400">
          Artificial Intelligence
        </h1>

        <p className="mt-6 max-w-2xl text-gray-300 text-lg">
          Artificial Intelligence (AI) is transforming the world by enabling
          machines to learn, think, and make decisions like humans.
        </p>

        <button className="mt-8 px-6 py-3 bg-green-500 text-black font-semibold rounded-lg hover:bg-green-400 transition">
          Learn More
        </button>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-20 px-6 bg-gray-900">
        <h2 className="text-3xl font-bold text-center text-red-500">
          Why Artificial Intelligence?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          <div className="border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-2">
              Smart Automation
            </h3>
            <p className="text-gray-400">
              AI automates complex tasks, saving time and improving efficiency.
            </p>
          </div>

          <div className="border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-2">
              Data Intelligence
            </h3>
            <p className="text-gray-400">
              Analyze large data sets and make accurate predictions.
            </p>
          </div>

          <div className="border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-2">
              Future Ready
            </h3>
            <p className="text-gray-400">
              AI prepares businesses and individuals for the future.
            </p>
          </div>
        </div>
      </section>

      {/* ===== ABOUT AI SECTION ===== */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-400">
            What is AI?
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Artificial Intelligence is the simulation of human intelligence
            in machines that are programmed to think, learn, and adapt.
            AI is used in healthcare, finance, education, robotics, and more.
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-700 py-6 text-center text-gray-400">
        © {new Date().getFullYear()} AI Platform. All rights reserved.
      </footer>

    </main>
  );
};

export default Home;