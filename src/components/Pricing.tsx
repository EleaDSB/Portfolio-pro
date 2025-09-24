import React, { useState } from 'react';

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  icon: string;
  color: string;
  timeline: string;
}

const Pricing: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans: PricingPlan[] = [
    {
      id: 'vitrine',
      name: 'Site Vitrine',
      price: '890€',
      period: 'HT',
      description: 'Parfait pour présenter votre activité et vos services de manière professionnelle.',
      features: [
        'Design responsive (mobile, tablette, desktop)',
        'Jusqu\'à 5 pages optimisées',
        'Formulaire de contact intégré',
        'Optimisation SEO de base',
        'Hébergement 1 an inclus',
        'Nom de domaine inclus',
        '3 révisions incluses',
        'Formation à la gestion du contenu'
      ],
      icon: '🌐',
      color: 'eds-primary',
      timeline: '2-3 semaines'
    },
    {
      id: 'ecommerce',
      name: 'E-commerce',
      price: '1990€',
      period: 'HT',
      description: 'Solution complète pour vendre en ligne avec toutes les fonctionnalités essentielles.',
      features: [
        'Boutique en ligne complète',
        'Système de paiement sécurisé (Stripe, PayPal)',
        'Gestion des stocks automatisée',
        'Interface d\'administration intuitive',
        'Design responsive premium',
        'Jusqu\'à 50 produits inclus',
        'Intégration réseaux sociaux',
        'Formation complète incluse',
        'Support technique 3 mois'
      ],
      highlighted: true,
      icon: '🛒',
      color: 'eds-secondary',
      timeline: '4-6 semaines'
    },
    {
      id: 'premium',
      name: 'Solution Premium',
      price: 'Sur devis',
      period: '',
      description: 'Pour des projets complexes nécessitant des fonctionnalités avancées et sur-mesure.',
      features: [
        'Développement 100% sur-mesure',
        'Application web progressive (PWA)',
        'Intégrations API complexes',
        'Système de réservation avancé',
        'Multi-langues et multi-devises',
        'Dashboard analytics personnalisé',
        'Maintenance et évolutions incluses',
        'Support prioritaire 24/7',
        'Consultation stratégique incluse'
      ],
      icon: '🚀',
      color: 'eds-accent',
      timeline: '6-12 semaines'
    }
  ];

  const additionalServices = [
    {
      name: 'Maintenance mensuelle',
      price: '49€/mois',
      description: 'Mises à jour, sauvegardes, monitoring'
    },
    {
      name: 'Formation personnalisée',
      price: '120€/h',
      description: 'Sessions individuelles ou en groupe'
    },
    {
      name: 'Rédaction de contenu',
      price: '25€/page',
      description: 'Textes optimisés SEO et engageants'
    },
    {
      name: 'Photographie produits',
      price: '15€/photo',
      description: 'Photos professionnelles retouchées'
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="tarifs" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-eds-dark mb-4">
            Tarifs <span className="text-eds-primary">Transparents</span>
            <span className="text-eds-accent">.</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Des solutions adaptées à chaque budget et chaque projet.
            Tous nos tarifs sont fixes, sans surprise, avec un accompagnement personnalisé.
          </p>
        </div>

        {/* Cartes de pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative eds-card overflow-hidden border-2 ${
                plan.highlighted
                  ? 'border-eds-secondary scale-105 transform'
                  : 'border-gray-100 hover:border-eds-primary/30'
              } ${selectedPlan === plan.id ? 'ring-4 ring-eds-primary/20' : ''}`}
              onClick={() => setSelectedPlan(selectedPlan === plan.id ? null : plan.id)}
            >
              {/* Badge populaire */}
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-gradient-to-r from-eds-secondary to-eds-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                    ⭐ Le plus populaire
                  </div>
                </div>
              )}

              {/* Header de la carte */}
              <div className={`p-6 text-center ${plan.highlighted ? 'bg-gradient-to-br from-eds-secondary/10 to-eds-primary/10' : ''}`}>
                <div className="text-4xl mb-3">{plan.icon}</div>
                <h3 className="text-2xl font-bold text-eds-dark mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className={`text-4xl font-bold text-${plan.color}`}>{plan.price}</span>
                  {plan.period && <span className="text-gray-500 ml-2">{plan.period}</span>}
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
                <div className={`inline-flex items-center mt-3 px-3 py-1 rounded-full text-xs font-medium bg-${plan.color}/10 text-${plan.color}`}>
                  <span className="w-2 h-2 bg-current rounded-full mr-2"></span>
                  Livraison: {plan.timeline}
                </div>
              </div>

              {/* Features */}
              <div className="p-6 pt-0">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className={`text-${plan.color} mr-3 mt-1 flex-shrink-0`}>✓</span>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Call to action */}
                <button
                  onClick={scrollToContact}
                  className={`w-full mt-6 py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-eds-secondary to-eds-primary text-white shadow-lg shadow-eds-secondary/30 hover:shadow-xl'
                      : `border-2 border-${plan.color} text-${plan.color} hover:bg-${plan.color} hover:text-white`
                  }`}
                >
                  {plan.price === 'Sur devis' ? 'Demander un devis' : 'Choisir cette offre'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Services additionnels */}
        <div className="eds-card p-8 mb-12">
          <h3 className="text-2xl font-bold text-center text-eds-dark mb-8">
            Services <span className="text-eds-primary">Complémentaires</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="text-center p-4 border border-gray-100 rounded-xl hover:border-eds-primary/30 transition-colors duration-300">
                <h4 className="font-semibold text-eds-dark mb-2">{service.name}</h4>
                <div className="text-2xl font-bold text-eds-primary mb-2">{service.price}</div>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Garanties et process */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Garanties */}
          <div className="bg-gradient-to-br from-eds-primary to-eds-secondary rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-6">🛡️ Mes Garanties</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-white/80 mr-3">✓</span>
                <div>
                  <div className="font-semibold">Satisfaction garantie</div>
                  <div className="text-white/80 text-sm">Révisions illimitées jusqu'à votre entière satisfaction</div>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-white/80 mr-3">✓</span>
                <div>
                  <div className="font-semibold">Délais respectés</div>
                  <div className="text-white/80 text-sm">Engagement de livraison dans les temps convenus</div>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-white/80 mr-3">✓</span>
                <div>
                  <div className="font-semibold">Support post-livraison</div>
                  <div className="text-white/80 text-sm">Assistance technique gratuite pendant 30 jours</div>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-white/80 mr-3">✓</span>
                <div>
                  <div className="font-semibold">Code source fourni</div>
                  <div className="text-white/80 text-sm">Vous êtes propriétaire à 100% de votre site</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Process de travail */}
          <div className="eds-card p-8">
            <h3 className="text-2xl font-bold text-eds-dark mb-6">🎯 Mon Process</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-eds-primary rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <div className="font-semibold text-eds-dark">Échange initial</div>
                  <div className="text-gray-600 text-sm">Découverte de vos besoins et objectifs</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-eds-secondary rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <div className="font-semibold text-eds-dark">Devis personnalisé</div>
                  <div className="text-gray-600 text-sm">Proposition détaillée avec timeline</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-eds-accent rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <div className="font-semibold text-eds-dark">Maquettes & validation</div>
                  <div className="text-gray-600 text-sm">Design et architecture approuvés ensemble</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-eds-primary rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 flex-shrink-0">
                  4
                </div>
                <div>
                  <div className="font-semibold text-eds-dark">Développement & tests</div>
                  <div className="text-gray-600 text-sm">Création du site avec suivis réguliers</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-eds-secondary rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 flex-shrink-0">
                  5
                </div>
                <div>
                  <div className="font-semibold text-eds-dark">Livraison & formation</div>
                  <div className="text-gray-600 text-sm">Mise en ligne et accompagnement</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action finale */}
        <div className="text-center mt-16">
          <div className="bg-eds-dark rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
            <div className="shine-effect">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Prêt à donner vie à votre projet ?
              </h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Contactez-moi dès aujourd'hui pour un devis personnalisé et gratuit.
                Premier échange sans engagement pour discuter de vos besoins.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={scrollToContact}
                  className="bg-gradient-to-r from-eds-primary to-eds-secondary text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  Demander un devis gratuit
                </button>
                <a
                  href="tel:+33XXXXXXXXX"
                  className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-eds-dark transition-all duration-300"
                >
                  📞 Appelez-moi
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;