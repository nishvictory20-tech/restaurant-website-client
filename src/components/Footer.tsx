import { Facebook, Instagram, Twitter, ChefHat } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-8">
          <div className="flex items-center space-x-3">
            <ChefHat className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold">Spice & Soul</span>
          </div>

          <div className="flex space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="text-center space-y-2">
            <p className="text-gray-400">
              123 Flavor Street, Culinary District
            </p>
            <p className="text-gray-400">
              Phone: +1 (555) 123-4567 | Email: hello@spiceandsoul.com
            </p>
          </div>

          <div className="pt-8 border-t border-gray-800 w-full text-center">
            <p className="text-gray-500">
              © {new Date().getFullYear()} Spice & Soul. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
