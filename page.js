export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white p-6">
        <h1 className="text-3xl font-bold">My Next.js Landing Page</h1>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-8">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Welcome Section</h2>
          <p>This is a simple landing page built with Next.js.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <p>Next.js provides great features for modern web development.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Get Started</h2>
          <p>Start building amazing applications today!</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 text-center">
        <p>© 2026 My Next.js App</p>
      </footer>
    </div>
  );
}