import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-eds-dark border-t border-eds-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="font-mono text-2xl font-bold text-eds-primary">
                &lt;<span className="text-eds-secondary">EDS</span><span className="text-eds-accent animate-pulse-slow">.</span>/&gt;
              </div>
              <div className="ml-3">
                <div className="text-white text-sm font-light tracking-widest uppercase">Web Solutions</div>
                <div className="text-eds-secondary text-xs italic">Code your vision</div>
              </div>
            </div>
            <p className="text-gray-300 max-w-md mb-6">
              Création de sites web modernes et performants pour indépendants, artisans et professionnels de l'hôtellerie-restauration.
            </p>
            <div className="text-eds-primary font-semibold mb-2">Innovation technique • Design moderne • Solutions sur-mesure</div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('presentation')}
                  className="text-gray-300 hover:text-eds-primary transition-colors duration-300"
                >
                  Présentation
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-300 hover:text-eds-primary transition-colors duration-300"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('tarifs')}
                  className="text-gray-300 hover:text-eds-primary transition-colors duration-300"
                >
                  Tarifs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-eds-primary transition-colors duration-300"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center">
                <span className="mr-2">📧</span>
                <a href="mailto:elea@edswebsolutions.fr" className="hover:text-eds-primary transition-colors duration-300">
                  elea@edswebsolutions.fr
                </a>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📱</span>
                <span>+33 X XX XX XX XX</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>L'Isle-Jourdain, France</span>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="mt-6">
              <h5 className="text-white font-medium mb-3">Suivez-moi</h5>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-eds-primary/20 border border-eds-primary/30 rounded-lg flex items-center justify-center hover:bg-eds-primary/30 transition-colors duration-300"
                >
                  <span className="text-eds-primary">💼</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-eds-secondary/20 border border-eds-secondary/30 rounded-lg flex items-center justify-center hover:bg-eds-secondary/30 transition-colors duration-300"
                >
                  <span className="text-eds-secondary">💻</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-eds-accent/20 border border-eds-accent/30 rounded-lg flex items-center justify-center hover:bg-eds-accent/30 transition-colors duration-300"
                >
                  <span className="text-eds-accent">🐦</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-eds-primary/20 text-center">
          <p className="text-gray-400">
            © {currentYear} EDS Web Solutions. Tous droits réservés. |
            <span className="text-eds-primary"> Création de sites web professionnels</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;