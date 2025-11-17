import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@spiceandsoul.com',
      link: 'mailto:hello@spiceandsoul.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '123 Flavor Street, Culinary District',
      link: 'https://maps.google.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      details: 'Mon-Sun: 11:30 AM - 10:00 PM',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-amber-50 to-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Visit Us</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            We'd love to welcome you to our restaurant
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <info.icon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
              {info.link ? (
                <a
                  href={info.link}
                  className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
                >
                  {info.details}
                </a>
              ) : (
                <p className="text-gray-700">{info.details}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
