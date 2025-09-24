import React, { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
}

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: "Restaurant Le Gourmet",
      category: "restaurant",
      description: "Site vitrine élégant avec système de réservation en ligne et menu interactif pour un restaurant gastronomique.",
      technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      image: "🍽️",
    },
    {
      id: 2,
      title: "Hôtel Belle Vue",
      category: "hotel",
      description: "Site moderne avec système de réservation, galerie photos et présentation des services pour un hôtel boutique.",
      technologies: ["WordPress", "WooCommerce", "CSS3", "JavaScript"],
      image: "🏨",
    },
    {
      id: 3,
      title: "Atelier Menuiserie Dupont",
      category: "artisan",
      description: "Portfolio professionnel présentant les créations d'un artisan menuisier avec formulaire de devis en ligne.",
      technologies: ["Vue.js", "Nuxt.js", "SCSS", "PHP"],
      image: "🔨",
    },
    {
      id: 4,
      title: "Coach Bien-être Sarah",
      category: "independant",
      description: "Site personnel pour une coach en développement personnel avec blog et système de prise de rendez-vous.",
      technologies: ["React", "Gatsby", "GraphQL", "Stripe"],
      image: "🧘‍♀️",
    },
    {
      id: 5,
      title: "Boulangerie Artisanale",
      category: "artisan",
      description: "E-commerce avec commande en ligne et présentation des produits artisanaux d'une boulangerie locale.",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS Grid"],
      image: "🥖",
    },
    {
      id: 6,
      title: "Pizzeria Da Marco",
      category: "restaurant",
      description: "Site responsive avec menu digital, commande en ligne et système de livraison pour une pizzeria familiale.",
      technologies: ["WordPress", "WooCommerce", "PHP", "MySQL"],
      image: "🍕",
    },
  ];

  const categories = [
    { id: 'all', name: 'Tous les projets', icon: '🌐' },
    { id: 'restaurant', name: 'Restaurants', icon: '🍽️' },
    { id: 'hotel', name: 'Hôtels', icon: '🏨' },
    { id: 'artisan', name: 'Artisans', icon: '🔧' },
    { id: 'independant', name: 'Indépendants', icon: '💼' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-eds-dark mb-4">
            Mes <span className="text-eds-primary">Créations</span>
            <span className="text-eds-accent">.</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Découvrez une sélection de mes projets récents, conçus pour différents secteurs d'activité.
            Chaque site est pensé pour répondre aux besoins spécifiques de mes clients.
          </p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-eds-primary to-eds-secondary text-white shadow-lg shadow-eds-primary/30'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group eds-card overflow-hidden hover:border-eds-primary/30"
            >
              {/* Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-eds-primary/10 to-eds-secondary/10 flex items-center justify-center relative overflow-hidden">
                <div className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-eds-dark mb-2 group-hover:text-eds-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="bg-eds-primary/10 text-eds-primary px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Action */}
                <button className="w-full bg-gradient-to-r from-eds-primary to-eds-secondary text-white py-2 px-4 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  Voir les détails
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-eds-primary to-eds-secondary rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden shine-effect shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Votre projet mérite une solution unique
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Chaque entreprise est différente. Parlons de vos objectifs et créons ensemble
              un site web qui vous ressemble et qui convertit.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-eds-primary px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              Discutons de votre projet
            </button>
          </div>
        </div>

        {/* Témoignages */}
        <div className="mt-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-eds-dark mb-12">
            Ce que disent mes <span className="text-eds-primary">clients</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-eds-primary rounded-full flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-eds-dark">Marco Rossi</h4>
                  <p className="text-sm text-gray-600">Propriétaire, Pizzeria Da Marco</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Eléa a transformé notre présence en ligne. Le site est magnifique et nos commandes ont augmenté de 40%!"
              </p>
              <div className="flex text-eds-primary mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-eds-secondary rounded-full flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-eds-dark">Sarah Martin</h4>
                  <p className="text-sm text-gray-600">Coach Bien-être</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Professionnelle, créative et à l'écoute. Mon site reflète parfaitement mon activité et mes valeurs."
              </p>
              <div className="flex text-eds-primary mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-eds-accent rounded-full flex items-center justify-center text-white font-bold">
                  P
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-eds-dark">Pierre Dupont</h4>
                  <p className="text-sm text-gray-600">Artisan Menuisier</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Un travail de qualité qui met en valeur mon savoir-faire. Je recommande vivement!"
              </p>
              <div className="flex text-eds-primary mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;