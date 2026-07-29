const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 mt-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold">
            Senippah Catering
          </h2>

          <p className="mt-4 text-gray-400">
            Delicious meals crafted with passion for every occasion.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-gray-400">
            <li>Home</li>
            <li>Services</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            Contact
          </h3>

          <p className="mt-4 text-gray-400">
            senippahcatering@gmail.com
          </p>

          <p className="text-gray-400">
            +234 800 000 0000
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 border-t border-gray-700 pt-6">
        © {new Date().getFullYear()} Senippah Catering. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer