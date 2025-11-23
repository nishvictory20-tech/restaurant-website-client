export default function Story() {
  return (
    <section id="story" className="py-24 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Story</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              A Journey of Flavor and Heritage
            </h3>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Our story begins with a simple dream: to share the vibrant flavors and rich culinary traditions passed down through generations. What started as family recipes prepared in a small kitchen has blossomed into a restaurant dedicated to authenticity and excellence.
              </p>
              <p>
                We've traveled across regions, learned from master chefs, and gathered inspiration from street vendors and home cooks alike. Every spice blend, every cooking technique, and every presentation reflects our commitment to honoring tradition while embracing innovation.
              </p>
              <p>
                Today, we're proud to welcome guests from all walks of life, sharing meals that nourish not just the body, but the soul. Our kitchen is a place where heritage meets creativity, and every plate tells a story of passion, dedication, and love for the culinary arts.
              </p>
            </div>
          </div>

          <div className="order-1 md:order-2 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/3217156/pexels-photo-3217156.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Cooking in kitchen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
