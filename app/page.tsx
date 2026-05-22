export default function SummerSquadWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-yellow-50 text-slate-800">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-yellow-400 text-white">
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">

          <div className="inline-block bg-white/20 rounded-full px-5 py-2 text-sm font-semibold mb-6">
            Created by Local High School Students
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            Study Squad <span className="text-yellow-200">Summer Tutoring</span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-blue-50 leading-relaxed mb-10">
            A fun, encouraging summer tutoring program designed to help students
            stay sharp, build confidence, and succeed before the new school year.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            <a
              href="https://forms.gle/XAxmKpqKoiVqn8rPA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-300 hover:bg-yellow-200 text-slate-900 font-bold px-8 py-4 rounded-2xl shadow-xl text-lg"
            >
              Register Now
            </a>

            <a
              href="mailto:summersquad2026@gmail.com"
              className="bg-white/20 border border-white/30 px-8 py-4 rounded-2xl font-semibold"
            >
              Contact Us
            </a>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h2 className="text-4xl font-bold mb-6 text-blue-700">
              What is Summer Squad?
            </h2>

            <p className="text-lg leading-relaxed mb-5">
              Summer Squad is a tutoring and enrichment program started by four
              local high school students who wanted to create a productive,
              supportive, and exciting summer experience for younger students.
            </p>

            <p className="text-lg leading-relaxed mb-5">
              Whether your child needs help with school subjects, summer packets,
              essay writing, or confidence building, we are here to help in a
              small-group environment that feels welcoming and motivating.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-white rounded-2xl p-5 shadow-md border border-blue-100">
                <div className="text-3xl font-extrabold text-blue-600">
                  K–9
                </div>

                <div className="mt-2 text-sm text-slate-600">
                  Open to Kindergarten through 9th Grade
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-md border border-yellow-100">

                <div className="text-3xl font-extrabold text-yellow-500">
                  2 Months
                </div>

                <div className="mt-2 text-sm text-slate-600">
                  June 15 – August 15
                </div>

              </div>

            </div>

          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
            <img
              src="/poster.png"
              alt="Study Squad Poster"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </section>

      {/* Program Details */}
      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold text-blue-700 mb-4">
              Program Information
            </h2>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything parents need to know about Summer Squad.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-blue-50 rounded-3xl p-8 shadow-sm border border-blue-100">

              <div className="text-5xl mb-4">📅</div>

              <h3 className="text-2xl font-bold mb-4 text-blue-700">
                When?
              </h3>

              <p className="text-lg font-semibold mb-2">
                Mondays & Fridays
              </p>

              <p className="mb-2">
                1:00 PM – 4:00 PM
              </p>

              <p className="text-slate-600">
                Time slots by group:
                <br />1–2 PM
                <br />2–3 PM
                <br />3–4 PM
              </p>

            </div>

            <div className="bg-yellow-50 rounded-3xl p-8 shadow-sm border border-yellow-100">

              <div className="text-5xl mb-4">📚</div>

              <h3 className="text-2xl font-bold mb-4 text-yellow-600">
                What We Help With
              </h3>

              <ul className="space-y-3 text-lg">
                <li>✔ Math</li>
                <li>✔ Reading</li>
                <li>✔ Essay Writing</li>
                <li>✔ Public Speaking</li>
                <li>✔ Summer Packets</li>
                <li>✔ Confidence Building</li>
              </ul>

            </div>

            <div className="bg-green-50 rounded-3xl p-8 shadow-sm border border-green-100">

              <div className="text-5xl mb-4">📍</div>

              <h3 className="text-2xl font-bold mb-4 text-green-700">
                Where?
              </h3>

              <p className="text-lg leading-relaxed">
                Tutoring sessions are held in Apex.
                <br />
                Students from everywhere are welcome.
              </p>

              <div className="mt-6 bg-white rounded-2xl p-4 border border-green-100">

                <p className="font-semibold text-green-700">
                  Flexible Support
                </p>

                <p className="text-slate-600 mt-2 text-sm">
                  If you cannot attend in person, we can work with families to
                  find other support options.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Why Join */}
      <section className="py-20 bg-gradient-to-r from-yellow-100 via-white to-blue-100">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-slate-800 mb-12">
            Why Families Love Summer Squad
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold mb-3">
                Small Groups
              </h3>
              <p className="text-slate-600">
                Students get personalized support and attention.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold mb-3">
                Friendly Tutors
              </h3>
              <p className="text-slate-600">
                Learn from motivated local high school students.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold mb-3">
                Confidence Building
              </h3>
              <p className="text-slate-600">
                Students grow academically and personally.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3">
                Summer Success
              </h3>
              <p className="text-slate-600">
                Stay prepared and ready for the school year ahead.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 text-white text-center">

        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-5xl font-extrabold mb-6">
            Sign Up Today!
          </h2>

          <p className="text-xl text-blue-100 mb-10">
            Spots are limited. Give your child a summer filled with learning,
            growth, and confidence.
          </p>

          <div className="flex flex-col md:flex-row gap-5 justify-center items-center">

            <a
              href="https://forms.gle/XAxmKpqKoiVqn8rPA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-300 text-slate-900 px-10 py-5 rounded-2xl text-xl font-bold"
            >
              Register Here
            </a>

            <a
              href="mailto:summersquad2026@gmail.com"
              className="border border-white/30 px-10 py-5 rounded-2xl text-xl font-semibold"
            >
              Email Us
            </a>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="text-2xl font-bold text-white">
              Study Squad
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Summer Tutoring by Local High School Students
            </p>
          </div>

          <div className="text-center md:text-right">

            <p className="font-semibold">
              Questions?
            </p>

            <a
              href="mailto:summersquad2026@gmail.com"
              className="text-yellow-300 hover:underline"
            >
              summersquad2026@gmail.com
            </a>

          </div>

        </div>

      </footer>

    </div>
  )
}