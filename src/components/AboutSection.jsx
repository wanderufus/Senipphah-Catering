const AboutSection = () => {
  return (
    <section className="py-24 px-6 bg-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Image Side */}
        <div>
          <img
            src="/public/decoration.jpg"
            alt="Senippah Catering"
            className="w-full rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* Text Side */}
        <div>

          <p className="text-(--color-secondary) font-semibold uppercase tracking-widest">
            About Senippah Catering
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Delicious Meals Crafted
            <span className="text-(--color-secondary)"> With Passion</span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Senippah Catering is dedicated to delivering unforgettable culinary
            experiences for weddings, birthdays, corporate events, and private
            gatherings. We combine fresh ingredients, creativity, and exceptional
            service to make every occasion special.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            From local delicacies to modern dishes, our team is committed to
            quality, taste, and customer satisfaction in every meal we serve.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10">

            <div className="text-center">
              <h3 className="text-3xl font-bold text-(--color-secondary)">
                500+
              </h3>

              <p className="mt-2 text-gray-600">
                Events Served
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-(--color-secondary)">
                5★
              </h3>

              <p className="mt-2 text-gray-600">
                Customer Rating
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-(--color-secondary)">
                100%
              </h3>

              <p className="mt-2 text-gray-600">
                Fresh Ingredients
              </p>
            </div>

          </div>

          {/* Button */}
          <button className="mt-10 px-8 py-4 rounded-xl bg-(--color-secondary) text-white font-semibold hover:bg-[var(--color-accent)] transition duration-300 cursor-pointer shadow-lg">
            Learn More
          </button>

        </div>

      </div>

    </section>
  )
}

export default AboutSection