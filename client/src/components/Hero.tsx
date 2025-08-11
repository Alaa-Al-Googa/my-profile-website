export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offsetTop = section.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-secondary-dark to-primary-dark opacity-90"></div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 animate-fade-in">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
          Hi, I'm <span className="gradient-text">Alaa Al Quqa</span>
        </h1>
        <p className="text-xl sm:text-2xl text-text-muted mb-8 typing-animation max-w-4xl">
          Flutter Developer | Mobile Apps Specialist
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => scrollToSection("projects")}
            className="bg-accent-gold text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105"
            data-testid="button-view-work"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="border-2 border-accent-gold text-accent-gold px-8 py-3 rounded-full font-semibold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </button>
        </div>
        
        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <a
            href="https://www.linkedin.com/in/alaaalquqa/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent-gold text-2xl transition-colors duration-300"
            data-testid="link-linkedin"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/Alaa-Al-Googa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent-gold text-2xl transition-colors duration-300"
            data-testid="link-github"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="mailto:alaagooga2000@gmail.com"
            className="text-text-muted hover:text-accent-gold text-2xl transition-colors duration-300"
            data-testid="link-email"
          >
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-accent-gold text-2xl"></i>
      </div>
    </section>
  );
}
