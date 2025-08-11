export default function Footer() {
  return (
    <footer className="bg-secondary-dark border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-text-muted text-sm" data-testid="text-copyright">
              © 2025 Alaa Al Quqa. All Rights Reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/in/alaaalquqa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-gold transition-colors duration-300"
              data-testid="footer-linkedin"
            >
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            <a
              href="https://github.com/Alaa-Al-Googa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-gold transition-colors duration-300"
              data-testid="footer-github"
            >
              <i className="fab fa-github text-xl"></i>
            </a>
            <a
              href="mailto:alaagooga2000@gmail.com"
              className="text-text-muted hover:text-accent-gold transition-colors duration-300"
              data-testid="footer-email"
            >
              <i className="fas fa-envelope text-xl"></i>
            </a>
            <a
              href="https://twitter.com/alaa_quqa2000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-gold transition-colors duration-300"
              data-testid="footer-twitter"
            >
              <i className="fab fa-twitter text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
