import React from 'react';

export default function AboutPage() {
  const nutrition = [
    { parameter: "Energy", per100g: "496.71 Kcal", perServing: "49.6 Kcal" },
    { parameter: "Carbohydrates (g)", per100g: "48.02", perServing: "4.8" },
    { parameter: "Fat (g)", per100g: "25.75", perServing: "2.57" },
    { parameter: "Protein (g)", per100g: "18.22", perServing: "1.82" }
  ];

  const teamMembers = [
    { name: "Hamza Arif Khan", position: "Managing Director", image: "/team/hamza-arif-khan.jpg" },
    { name: "Rana Awais Yaqoob", position: "Business Developer Executive", image: "/team/rana-awais-yaqoob.jpg" },
    { name: "Sehar Awais", position: "Social Media Lead", image: "/team/sehar-awais.jpg" }
  ];

  const values = [
    {
      icon: "🏺",
      title: "Traditional Heritage",
      description: "We preserve and honor traditional Pakistani recipes passed down through generations"
    },
    {
      icon: "⭐",
      title: "Quality First",
      description: "Every product undergoes rigorous quality checks to ensure the highest standards"
    },
    {
      icon: "🛡️",
      title: "Hygienically Packed",
      description: "Every pack is sealed hygienically to keep our nimko fresh and crunchy"
    },
    {
      icon: "❤️",
      title: "Customer Satisfaction",
      description: "Your happiness is our priority - we strive to exceed expectations"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/nimko-2.jpg')",
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-900/80 to-orange-600/80"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About Salt Snacks
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto">
              Crafting authentic Pakistani flavors with traditional recipes and modern quality standards
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="w-24 h-1 bg-yellow-500 rounded-full mb-6"></div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Salt Snacks is a Pakistani snacks brand based in New Latifabad, Multan,
                with a simple mission: to bring authentic Pakistani nimko and snacks to every household.
                Our signature product, Mann-o-Salva, is a premium nimko mix made with traditional recipes
                and quality ingredients.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                <span className="font-semibold text-gray-900">SALT</span> stands for{' '}
                <span className="font-semibold text-yellow-600">Seith Awais Laziz Taste</span>.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our journey has been driven by a commitment to quality, authenticity, and customer 
                satisfaction. We believe that food is not just sustenance but a connection to our 
                culture, traditions, and loved ones.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we continue to honor our roots while embracing modern production techniques 
                to ensure consistent quality and taste in every product we create.
              </p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div 
                className="w-full h-96 rounded-lg shadow-xl bg-cover bg-center"
                style={{
                  backgroundImage: "url('/nimko-3.jpg')"
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gradient-to-b from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in-up">Our Values</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-4xl mb-4 text-center">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">{value.title}</h3>
                <p className="text-gray-600 text-center">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mann-o-Salva Spotlight */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in-up">Mann-o-Salva™</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
            <p className="text-lg text-gray-600 mt-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              Premium Nimko &amp; Snacks: available in Rs. 20 and Rs. 50 packs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="animate-fade-in-up">
              <img
                src="/mann-o-salva-pack.jpg"
                alt="Mann-o-Salva Premium Nimko & Snacks pack by Salt Snacks"
                className="w-full rounded-lg shadow-xl"
              />
            </div>

            <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ingredients</h3>
                <p className="text-gray-600 leading-relaxed">
                  Gram Flour, Palm Oil (non hydrogenated), Peanut, Chickpeas, Gram Pulse, Brown Lentil,
                  Raisins, White Salt, Black Salt, Red Chilli Powder, Garlic Powder, Acidity Regulator (E 330)
                </p>
                <p className="text-sm font-semibold text-red-700 mt-3">
                  Allergen Warning: This product contains peanut.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Nutritional Information</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border border-gray-200 rounded-lg">
                    <thead className="bg-yellow-50">
                      <tr>
                        <th className="px-4 py-2 text-sm font-semibold text-gray-900">Parameter</th>
                        <th className="px-4 py-2 text-sm font-semibold text-gray-900">Per 100g</th>
                        <th className="px-4 py-2 text-sm font-semibold text-gray-900">Per 10g Serving</th>
                      </tr>
                    </thead>
                    <tbody>
                      {nutrition.map((row) => (
                        <tr key={row.parameter} className="border-t border-gray-200">
                          <td className="px-4 py-2 text-gray-700">{row.parameter}</td>
                          <td className="px-4 py-2 text-gray-700">{row.per100g}</td>
                          <td className="px-4 py-2 text-gray-700">{row.perServing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Hygienically Packed", "Halal", "Pakistan Standards"].map((badge) => (
                  <span key={badge} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                    {badge}
                  </span>
                ))}
              </div>

              <p className="text-gray-600 text-sm">
                Store in a cool &amp; dry place, away from sunlight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in-up">Meet Our Team</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-72 bg-yellow-100 flex items-center justify-center">
                  {/* Initials show until the photo is added to public/team */}
                  <span className="text-5xl font-bold text-yellow-700">
                    {member.name.split(' ').map((part) => part[0]).join('')}
                  </span>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-yellow-600 mt-1">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-xl text-white max-w-4xl mx-auto leading-relaxed">
              "To preserve and share the authentic flavors of Pakistan through traditional recipes, 
              while maintaining the highest standards of quality and customer satisfaction. We are 
              committed to bringing families together through the joy of delicious, wholesome snacks 
              that celebrate our rich culinary heritage."
            </p>
            <div className="mt-8">
              <div className="inline-block bg-white text-yellow-600 px-8 py-3 rounded-lg text-lg font-semibold">
                - The Salt Snacks Family
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Have questions about our products or want to learn more about our story? 
              We'd love to hear from you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-yellow-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-600 hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Us
              </a>
              <a 
                href="/products" 
                className="bg-gray-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View Products
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
