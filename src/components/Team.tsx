export default function Team() {
  const team = [
    {
      name: 'Priya Sharma',
      role: 'Head Chef & Co-Founder',
      image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'With over 15 years of culinary experience, Priya brings authentic regional flavors to life with a modern twist. Her passion for traditional cooking techniques and innovative presentations has earned recognition from food critics worldwide.',
    },
    {
      name: 'Marcus Chen',
      role: 'Executive Chef',
      image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Marcus trained in renowned kitchens across Asia before joining our team. His expertise in flavor pairing and commitment to quality ingredients ensures every dish exceeds expectations. He believes cooking is an art form that speaks to the heart.',
    },
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            The talented individuals behind every memorable meal
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-amber-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-amber-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-700 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
