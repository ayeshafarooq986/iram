export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-green-100 px-12 py-10">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="About"
          width={280}
          height={280}
          className="border-2 border-green-600 rounded-lg shadow-lg"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-bold text-green-800 mb-6">About This Project</h2>
        <p className="text-lg text-gray-800 leading-relaxed">
          The About page gives you insight into the purpose of this app.  
          Every page is built with the same layout for practice,  
          but the content and design are slightly different.  
          This helps you understand the power of reusing structure.
        </p>
      </div>
    </section>
  );
}
