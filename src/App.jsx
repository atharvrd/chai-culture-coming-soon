import logo from "./assets/logo.png";

function App() {
  return (
    <div className="min-h-screen bg-royalCream px-6 py-8 flex flex-col">

      {/* Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between w-full">
        <img
          src={logo}
          alt="Chai Culture Logo"
          className="h-10 md:h-12"
        />
        <span className="text-sm tracking-widest text-royalBrown">
          EST. 2026
        </span>
      </header>

      {/* Invitation Section */}
      <main className="flex-grow max-w-3xl mx-auto mt-20 md:mt-24 text-center">
        <h1 className="text-4xl md:text-5xl text-royalBrown font-semibold tracking-wide">
          An Invitation Is Brewing
        </h1>

        <p className="mt-6 text-lg md:text-xl leading-relaxed text-royalBrown">
          From royal Indian households to your cup — a premium instant chai
          crafted with tradition, warmth, and pride.
        </p>

        {/* Divider */}
        <div className="mx-auto mt-10 h-[2px] w-24 bg-royalGold"></div>

        {/* Royal Guest List */}
        <div className="mt-12">
          <p className="mb-4 text-sm tracking-wide text-royalBrown">
            Join the Royal Guest List
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border border-royalBrown bg-transparent focus:outline-none focus:border-royalGold transition duration-300"
            />

            <button className="px-6 py-3 rounded-md bg-royalBrown text-royalCream hover:bg-black transition duration-300 tracking-wide">
              Notify Me
            </button>
          </div>

          <p className="mt-4 text-sm italic text-royalBrown">
            You’ll be among the first to know when the kettle is on ☕
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 text-center">
        <p className="mb-6 text-sm tracking-widest text-royalBrown">
          UNVEILING SOON
        </p>

        <div className="flex justify-center gap-8 text-sm text-royalBrown">
          <a href="#" className="hover:text-royalGold transition duration-300">
            Instagram
          </a>
          <a href="#" className="hover:text-royalGold transition duration-300">
            Twitter
          </a>
          <a href="#" className="hover:text-royalGold transition duration-300">
            LinkedIn
          </a>
        </div>
      </footer>

    </div>
  );
}

export default App;