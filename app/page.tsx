export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Raghav Lalan Institute
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Build Strong Mathematical Foundations with Personal Guidance.
          English Medium Online Classes for Class 8, 9, 10 & Vedic Maths.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://wa.me/917580888182?text=Hello%20Raghav%20Lalan%20Institute,%20I%20want%20to%20book%20a%20demo%20class."
            target="_blank"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-2xl text-lg"
          >
            WhatsApp Enquiry
          </a>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Courses Offered
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-2">
              Class 8 Mathematics
            </h3>
            <p>
              Strong foundation in Algebra, Mensuration,
              Proportion & Core Concepts.
            </p>
          </div>

          <div className="shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-2">
              Class 9 Mathematics
            </h3>
            <p>
              Polynomials, Geometry, Statistics & Concept Clarity.
            </p>
          </div>

          <div className="shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-2">
              Class 10 Mathematics
            </h3>
            <p>
              Board Exam Preparation with Trigonometry,
              Quadratics & More.
            </p>
          </div>

          <div className="shadow-lg rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-2">
              Vedic Maths (Weekend)
            </h3>
            <p>
              Speed Calculation Tricks, Mental Maths &
              Competitive Exam Support.
            </p>
          </div>

        </div>
      </section>

      {/* Fee Section */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Affordable Monthly Fee
        </h2>
        <p className="text-2xl font-semibold mb-4">
          ₹3000 / Month
        </p>
        <p>
          Includes live Zoom classes, study material,
          doubt sessions & weekly tests.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 text-center">
        <p>
          © {new Date().getFullYear()} Raghav Lalan Institute.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}