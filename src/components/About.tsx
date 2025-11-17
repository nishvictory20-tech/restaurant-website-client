import { Heart, Award, Users } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every dish is prepared with love and dedication to authentic flavors',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We source the finest ingredients to ensure excellence in every bite',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Creating a welcoming space where food brings people together',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Where Tradition Meets Innovation
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              At Spice & Soul, we believe that great food tells a story. Our restaurant is born from a deep respect for culinary traditions and a passion for creating memorable dining experiences.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Each recipe is a carefully crafted balance of authentic flavors and contemporary techniques, designed to transport you on a journey of taste and culture.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-xl bg-amber-50 hover:bg-amber-100 transition-all duration-300 transform hover:-translate-y-2"
            >
              <value.icon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-700 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
