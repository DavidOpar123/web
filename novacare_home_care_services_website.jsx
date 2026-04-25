export default function NovaCareWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-blue-900 leading-tight">
              NovaCare Home Care Services
            </h1>
            <p className="text-xl text-blue-700 mt-4 font-medium">
              Care That Grows With You
            </p>
            <p className="mt-6 text-lg leading-relaxed text-gray-700">
              At NovaCare Home Care Services, we believe that quality healthcare begins at home. We provide expert nursing care tailored to meet the unique needs of every individual—from infants to the elderly.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">
              With a dedicated team of qualified professionals, we bring compassionate, reliable, and personalized care right to your doorstep.
            </p>
            <p className="mt-4 text-lg font-semibold text-blue-800">
              Because with us, care truly grows with you.
            </p>
            <button className="mt-8 px-8 py-4 rounded-2xl bg-blue-700 text-white font-semibold shadow-lg hover:scale-105 transition">
              Contact Us Today
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-blue-100">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To provide compassionate, professional, and personalized home nursing care that supports individuals of all ages in achieving optimal health and comfort within their homes.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To be a trusted leader in home-based healthcare, delivering high-quality, accessible, and patient-centered nursing services to every generation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Home nursing care",
              "Elderly care & support",
              "Postnatal & newborn care",
              "Chronic illness management",
              "Wound care & medication management",
              "Palliative care",
            ].map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 md:px-16 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 text-center">
            {[
              ["Compassion", "We care with empathy and respect"],
              ["Excellence", "We deliver high-quality, professional services"],
              ["Integrity", "We uphold honesty and ethical practice"],
              ["Reliability", "We are dependable when it matters most"],
              ["Dignity", "We respect every client, regardless of age or condition"],
            ].map(([title, desc], index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md"
              >
                <h3 className="font-bold text-blue-800 mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-16 bg-blue-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            Let us care for your loved ones in the comfort of your home.
          </h2>
          <p className="text-lg mb-8">
            Contact NovaCare today and experience compassionate healthcare where it matters most — at home.
          </p>
          <button className="px-8 py-4 rounded-2xl bg-white text-blue-800 font-bold shadow-lg hover:scale-105 transition">
            Get In Touch
          </button>
        </div>
      </section>
    </div>
  );
}
