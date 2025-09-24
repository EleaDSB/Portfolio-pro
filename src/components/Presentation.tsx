import React from 'react';

const Presentation: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="presentation" className="min-h-screen bg-gradient-to-br from-eds-dark to-eds-gray flex items-center section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu principal */}
          <div className="space-y-8">
            {/* Hero Title */}
            <div className="space-y-4">
              <div className="text-eds-secondary text-lg font-medium tracking-wide">
                💻 Développeuse Web Freelance
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white">Transformons</span>
                <br />
                <span className="text-eds-primary">votre vision</span>
                <br />
                <span className="text-white">en</span>
                <span className="text-eds-secondary ml-3">réalité web</span>
                <span className="text-eds-accent animate-pulse-slow">.</span>
              </h1>
              <p className="text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed">
                Je crée des sites web modernes et performants pour les
                <span className="text-eds-primary font-semibold"> indépendants</span>,
                <span className="text-eds-secondary font-semibold"> artisans</span> et
                <span className="text-eds-accent font-semibold"> professionnels de l'hôtellerie-restauration</span>.
              </p>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="eds-btn-primary text-lg px-8 py-4"
              >
                Démarrer un projet
              </button>
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="eds-btn-outline text-lg px-8 py-4"
              >
                Voir mes créations
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-eds-primary mb-2">50+</div>
                <div className="text-gray-300 text-sm">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-eds-secondary mb-2">100%</div>
                <div className="text-gray-300 text-sm">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-eds-accent mb-2">24h</div>
                <div className="text-gray-300 text-sm">Temps de réponse</div>
              </div>
            </div>
          </div>

          {/* Carte de profil */}
          <div className="flex justify-center lg:justify-end">
            <div className="eds-card backdrop-blur-lg bg-white/5 border-eds-primary/20 max-w-md w-full">
              {/* Profile Header */}
              <div className="text-center mb-8">
                <div className="w-32 h-32 bg-gradient-to-br from-eds-primary to-eds-secondary rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="text-white text-4xl font-bold">ED</div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Eléa De Sousa</h3>
                <p className="text-eds-secondary font-medium">Développeuse Web Freelance</p>
                <div className="flex justify-center mt-3">
                  <div className="font-mono text-eds-primary text-lg">&lt;EDS/&gt;</div>
                </div>
              </div>

              {/* Spécialités */}
              <div className="space-y-4">
                <h4 className="text-white font-semibold text-lg border-b border-eds-primary/20 pb-2">
                  Mes spécialités
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <span className="text-eds-primary mr-3">⚡</span>
                    <span>Sites vitrine modernes</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="text-eds-secondary mr-3">🛍️</span>
                    <span>E-commerce performant</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="text-eds-accent mr-3">📱</span>
                    <span>Design responsive</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="text-eds-primary mr-3">🚀</span>
                    <span>Optimisation SEO</span>
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-6 pt-6 border-t border-eds-primary/20">
                <h5 className="text-white font-medium mb-3">Technologies</h5>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Vue.js', 'WordPress', 'Tailwind', 'Node.js'].map((tech) => (
                    <span
                      key={tech}
                      className="bg-eds-primary/20 text-eds-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section avantages */}
        <div className="mt-20 pt-20 border-t border-eds-primary/20">
          <h2 className="text-3xl font-bold text-center text-white mb-4">
            Pourquoi choisir <span className="text-eds-primary">EDS Web Solutions</span> ?
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">
            Une approche personnalisée pour des résultats qui dépassent vos attentes
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-eds-primary to-eds-secondary rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Approche personnalisée</h3>
              <p className="text-gray-300">
                Chaque projet est unique. Je prends le temps de comprendre vos besoins spécifiques pour créer une solution sur-mesure.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-eds-secondary to-eds-accent rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Performance optimale</h3>
              <p className="text-gray-300">
                Sites rapides, optimisés pour le SEO et conçus pour convertir vos visiteurs en clients.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-eds-accent to-eds-primary rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Support continu</h3>
              <p className="text-gray-300">
                Je vous accompagne même après la mise en ligne avec un support technique et des conseils personnalisés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Presentation;