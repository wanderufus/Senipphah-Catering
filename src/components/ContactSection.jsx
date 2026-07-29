const ContactSection = () => {
  return (
    <section className="py-24 px-6 bg-(--color-accent)">

      <div className="max-w-6xl mx-auto">

        <div className="text-center">
          <p className="text-(--color-secondary) font-semibold uppercase tracking-widest">
            Contact Senippah Catering
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Let’s Cater Your Next
            <span className="text-(--color-primary)"> Special Event</span>
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            From intimate gatherings to large celebrations, Senippah Catering
            delivers delicious meals and exceptional service tailored to your needs.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-bold text-center text-(--color-accent)">
               Email Us
            </h3>

            <p className="mt-4 text-gray-600 text-center">
              senippah@gmail.com
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-bold text-center text-(--color-accent)">
               Call Us
            </h3>

            <p className="mt-4 text-gray-600 text-center">
              +234 800 000 0000
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-bold text-center text-(--color-accent)">
               Location
            </h3>

            <p className="mt-4 text-gray-600 text-center">
              Lagos, Nigeria
            </p>
          </div>

        </div>

        {/* CTA Buttons */}
        <div className="mt-14 flex justify-center gap-5 flex-wrap">

          <button className="px-8 py-4 rounded-xl bg-(--color-secondary) text-white font-semibold hover:bg-[var(--color-accent)] transition duration-300 cursor-pointer shadow-lg">
            Book Catering
          </button>

          <button className="px-8 py-4 rounded-xl border border-gray-300 font-semibold hover:bg-white transition duration-300 cursor-pointer">
            View Menu
          </button>

        </div>

      </div>

    </section>
  )
}

export default ContactSection