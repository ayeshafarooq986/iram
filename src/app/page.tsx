export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-gray-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-extrabold text-blue-900 mb-6">Welcome Home</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          This homepage is designed with a simple two-column layout.  
          On one side, we present text content.  
          On the other side, a neat box-shaped image is displayed.  
          This is the starting point of your Next.js project.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="Home"
          width={280}
          height={280}
          className="border-2 border-blue-400 shadow-xl rounded-lg"
        />
      </div>
    </main>
  );
}
