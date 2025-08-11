export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
              alt="Alaa - Flutter Developer"
              className="rounded-2xl shadow-2xl w-full max-w-md mx-auto hover-lift"
              data-testid="img-profile"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Flutter Developer & Mobile Apps Specialist</h3>
            <p className="text-lg text-text-muted leading-relaxed" data-testid="text-bio">
              I am Alaa, a professional Flutter developer pursuing a Master's degree in Computer Science and Engineering, holding a Bachelor's degree in Applied Information Technology. I have strong expertise in developing high-quality mobile applications for iOS and Android using Flutter, integrating APIs, and implementing AI-powered solutions. I have delivered projects in various domains, including e-commerce, finance, news, and utility applications.
            </p>
            
            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-gold" data-testid="text-projects-count">15+</div>
                <div className="text-text-muted">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-gold" data-testid="text-experience-years">3+</div>
                <div className="text-text-muted">Years Experience</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://linkedin.com/in/alaa-flutter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-accent-gold text-primary-dark rounded-full font-semibold hover:bg-yellow-500 transition-all duration-300"
                data-testid="button-linkedin"
              >
                <i className="fab fa-linkedin mr-2"></i>
                LinkedIn
              </a>
              <a
                href="https://github.com/alaa-flutter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border-2 border-accent-gold text-accent-gold rounded-full font-semibold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
                data-testid="button-github"
              >
                <i className="fab fa-github mr-2"></i>
                GitHub
              </a>
              <a
                href="/cv-alaa-flutter-developer.pdf"
                download
                className="inline-flex items-center px-6 py-3 border-2 border-accent-gold text-accent-gold rounded-full font-semibold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
                data-testid="button-download-cv"
              >
                <i className="fas fa-download mr-2"></i>
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
