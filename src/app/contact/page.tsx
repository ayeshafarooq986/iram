export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-yellow-100 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-yellow-900 mb-6">Get in Touch</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          This is the Contact page of the project.  
          You can reach us for queries, collaboration, or feedback.  
          Like the other pages, text and image are displayed side by side.  
          This makes the layout clean and easy to follow.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="Contact"
          width={280}
          height={280}
          className="border-2 border-yellow-600 shadow-md rounded-lg"
        />
      </div>
    </div>
  );
}
