export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-800">
              Build Amazing
              <span className="text-green-600"> Web Experiences</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Create modern, fast, and scalable applications using
              Next.js and Tailwind CSS.
            </p>

            <div className="mt-8 flex gap-4">

              <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
                Get Started
              </button>

              <button className="border border-green-600 text-green-600 px-6 py-3 rounded-xl hover:bg-green-50 transition">
                Learn More
              </button>

            </div>

          </div>

          {/* Right */}
          <div className="flex justify-center">

            <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-10">

              <div className="space-y-4">

                <div className="h-4 bg-green-200 rounded"></div>

                <div className="h-4 bg-gray-200 rounded w-3/4"></div>

                <div className="h-4 bg-gray-200 rounded"></div>

                <div className="h-40 bg-green-100 rounded-xl mt-6"></div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}
      <section className="container mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-3">
              Fast
            </h3>

            <p className="text-gray-600">
              Optimized performance with Next.js server rendering.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-3">
              Responsive
            </h3>

            <p className="text-gray-600">
              Looks great across desktop, tablet, and mobile.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-3">
              Modern
            </h3>

            <p className="text-gray-600">
              Built with clean UI and scalable architecture.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}