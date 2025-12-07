import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative py-24 bg-gray-900">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000&auto=format&fit=crop"
            alt="Shoe workshop"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl font-serif">
            The Art of the Step
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl">
            LuxeStep isn't just a store; it's a curation of movement. We believe the right shoe doesn't just complete an outfit—it changes how you walk through the world.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Our Philosophy</h2>
            <div className="prose prose-lg text-gray-500">
              <p className="mb-4">
                Founded in 2024, LuxeStep was born from a simple obsession: finding the perfect balance between high-fashion aesthetics and athletic performance.
              </p>
              <p className="mb-4">
                We source exclusively from top-tier brands like Balenciaga, Nike, and handcrafted Italian ateliers. Our rigorous selection process ensures that every pair of shoes on our platform is an authentic masterpiece.
              </p>
              <p>
                Whether you are running a marathon or walking the red carpet, we provide the foundation for your success.
              </p>
            </div>
          </div>
          <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden shadow-xl">
             <img 
                src="https://images.unsplash.com/photo-1607522370275-f14206c19bd9?q=80&w=1000&auto=format&fit=crop"
                alt="Shoe detail"
                className="w-full h-full object-cover"
             />
          </div>
        </div>

        <div className="mt-24 border-t border-gray-100 pt-16">
            <h3 className="text-center font-serif text-2xl font-bold mb-10">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6 bg-gray-50 rounded-lg">
                    <span className="text-4xl mb-4 block">💎</span>
                    <h4 className="font-bold mb-2">Uncompromised Quality</h4>
                    <p className="text-sm text-gray-600">We verify every stitch, sole, and lace.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-lg">
                    <span className="text-4xl mb-4 block">🌍</span>
                    <h4 className="font-bold mb-2">Global Curation</h4>
                    <p className="text-sm text-gray-600">Sourcing trends from Tokyo, Milan, and NY.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-lg">
                    <span className="text-4xl mb-4 block">♻️</span>
                    <h4 className="font-bold mb-2">Sustainable Steps</h4>
                    <p className="text-sm text-gray-600">Focusing on brands that prioritize the planet.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};