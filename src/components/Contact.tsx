import React, { useState } from 'react';

interface FormData {
  nom: string;
  email: string;
  telephone: string;
  entreprise: string;
  typeProjet: string;
  budget: string;
  message: string;
  urgence: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    email: '',
    telephone: '',
    entreprise: '',
    typeProjet: '',
    budget: '',
    message: '',
    urgence: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const projectTypes = [
    'Site vitrine',
    'E-commerce',
    'Refonte de site existant',
    'Application web',
    'Maintenance/Support',
    'Autre'
  ];

  const budgetRanges = [
    'Moins de 1000€',
    '1000€ - 2500€',
    '2500€ - 5000€',
    '5000€ - 10000€',
    'Plus de 10000€'
  ];

  const urgencyLevels = [
    'Pas pressé (> 2 mois)',
    'Délai normal (1-2 mois)',
    'Urgent (< 1 mois)',
    'Très urgent (< 2 semaines)'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'envoi de formulaire
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 bg-gradient-to-br from-eds-dark to-eds-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eds-card p-12 shadow-xl">
            <div className="text-6xl mb-6">✅</div>
            <h2 className="text-3xl font-bold text-eds-dark mb-4">Message envoyé avec succès !</h2>
            <p className="text-gray-600 text-lg mb-6">
              Merci pour votre demande. Je reviendrai vers vous dans les plus brefs délais, généralement sous 24h.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-eds-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-eds-primary/90 transition-colors"
              >
                Envoyer un autre message
              </button>
              <a
                href="tel:+33XXXXXXXXX"
                className="border border-eds-primary text-eds-primary px-6 py-3 rounded-full font-semibold hover:bg-eds-primary hover:text-white transition-colors"
              >
                📞 Appel direct
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-eds-dark to-eds-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Parlons de votre <span className="text-eds-primary">Projet</span>
            <span className="text-eds-accent">.</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Prêt à transformer votre idée en site web performant ?
            Contactez-moi dès aujourd'hui pour un devis personnalisé et gratuit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Informations de contact */}
          <div className="space-y-8">
            {/* Contact direct */}
            <div className="bg-white/5 backdrop-blur-lg border border-eds-primary/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">📞 Contact Direct</h3>
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <span className="text-eds-primary mr-3">📧</span>
                  <div>
                    <div className="font-medium">Email</div>
                    <a href="mailto:elea@edswebsolutions.fr" className="text-eds-primary hover:text-eds-secondary transition-colors">
                      elea@edswebsolutions.fr
                    </a>
                  </div>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="text-eds-secondary mr-3">📱</span>
                  <div>
                    <div className="font-medium">Téléphone</div>
                    <a href="tel:+33XXXXXXXXX" className="text-eds-secondary hover:text-eds-primary transition-colors">
                      +33 X XX XX XX XX
                    </a>
                  </div>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="text-eds-accent mr-3">📍</span>
                  <div>
                    <div className="font-medium">Localisation</div>
                    <div>L'Isle-Jourdain, France</div>
                    <div className="text-sm text-gray-400">Interventions dans un rayon de 50km</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-white/5 backdrop-blur-lg border border-eds-primary/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">🕒 Disponibilités</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="text-eds-primary">9h - 18h</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="text-eds-secondary">9h - 12h</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="text-gray-400">Fermé</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-eds-primary/10 rounded-lg">
                <p className="text-sm text-eds-primary font-medium">
                  ⚡ Réponse garantie sous 24h les jours ouvrés
                </p>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="bg-white/5 backdrop-blur-lg border border-eds-primary/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">🌐 Suivez-moi</h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="#"
                  className="flex items-center justify-center p-3 bg-eds-primary/20 border border-eds-primary/30 rounded-lg hover:bg-eds-primary/30 transition-colors"
                >
                  <span className="text-eds-primary mr-2">💼</span>
                  <span className="text-white text-sm">LinkedIn</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center p-3 bg-eds-secondary/20 border border-eds-secondary/30 rounded-lg hover:bg-eds-secondary/30 transition-colors"
                >
                  <span className="text-eds-secondary mr-2">💻</span>
                  <span className="text-white text-sm">GitHub</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center p-3 bg-eds-accent/20 border border-eds-accent/30 rounded-lg hover:bg-eds-accent/30 transition-colors"
                >
                  <span className="text-eds-accent mr-2">📸</span>
                  <span className="text-white text-sm">Instagram</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center p-3 bg-eds-primary/20 border border-eds-primary/30 rounded-lg hover:bg-eds-primary/30 transition-colors"
                >
                  <span className="text-eds-primary mr-2">🐦</span>
                  <span className="text-white text-sm">Twitter</span>
                </a>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <div className="eds-card p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-eds-dark mb-6">💬 Parlez-moi de votre projet</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Informations personnelles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                      placeholder="Votre nom et prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                      placeholder="+33 X XX XX XX XX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise / Activité
                    </label>
                    <input
                      type="text"
                      name="entreprise"
                      value={formData.entreprise}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                </div>

                {/* Détails du projet */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de projet *
                    </label>
                    <select
                      name="typeProjet"
                      value={formData.typeProjet}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                    >
                      <option value="">Sélectionner un type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget estimé
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                    >
                      <option value="">Sélectionner un budget</option>
                      {budgetRanges.map((budget) => (
                        <option key={budget} value={budget}>{budget}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgence du projet
                  </label>
                  <select
                    name="urgence"
                    value={formData.urgence}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors"
                  >
                    <option value="">Sélectionner une urgence</option>
                    {urgencyLevels.map((urgence) => (
                      <option key={urgence} value={urgence}>{urgence}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Décrivez votre projet *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eds-primary focus:border-transparent transition-colors resize-none"
                    placeholder="Parlez-moi de votre projet, vos objectifs, vos contraintes, vos préférences design, fonctionnalités souhaitées, etc."
                  />
                </div>

                {/* Bouton d'envoi */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="eds-btn-primary text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Envoi en cours...
                      </span>
                    ) : (
                      'Envoyer ma demande'
                    )}
                  </button>
                  <p className="text-sm text-gray-500 mt-3">
                    * Champs obligatoires • Réponse sous 24h garantie
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Section FAQ rapide */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center text-white mb-12">
            Questions <span className="text-eds-primary">Fréquentes</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-lg border border-eds-primary/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-3">🕐 Délais de réalisation ?</h4>
              <p className="text-gray-300 text-sm">
                Site vitrine : 2-3 semaines<br />
                E-commerce : 4-6 semaines<br />
                Projet sur-mesure : 6-12 semaines
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-eds-secondary/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-3">💰 Modalités de paiement ?</h4>
              <p className="text-gray-300 text-sm">
                30% à la commande<br />
                40% à la validation des maquettes<br />
                30% à la livraison
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-eds-accent/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-3">🛠️ Maintenance incluse ?</h4>
              <p className="text-gray-300 text-sm">
                Support gratuit 30 jours<br />
                Formation à la gestion<br />
                Maintenance optionnelle disponible
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;