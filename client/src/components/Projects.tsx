export default function Projects() {
  const projects = [
    {
      id: "book-store",
      title: "Book Store App",
      description: "Browse and purchase books online with advanced search, wishlist functionality, and secure payment integration.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "Firebase", "Payment"],
      github: "https://github.com/Alaa-Al-Googa/book-store-app",
      demo: "https://book-store-app-demo.com",
    },
    {
      id: "weather-app",
      title: "Weather App",
      description: "Real-time weather forecast with geolocation, detailed metrics, and beautiful weather animations.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "API", "GPS"],
      github: "https://github.com/Alaa-Al-Googa/weather-app",
      demo: "https://weather-app-demo.com",
    },
    {
      id: "news-app",
      title: "News App",
      description: "Latest news from multiple categories with bookmark feature, offline reading, and push notifications.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "News API", "Offline"],
      github: "https://github.com/Alaa-Al-Googa/news-app",
      demo: "https://news-app-demo.com",
    },
    {
      id: "forex-tracker",
      title: "Forex Tracker App",
      description: "Live forex data, interactive charts, trading insights, and portfolio management for currency traders.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "Charts", "Real-time"],
      github: "https://github.com/Alaa-Al-Googa/forex-tracker",
      demo: "https://forex-tracker-demo.com",
    },
    {
      id: "food-delivery",
      title: "Food Delivery App",
      description: "Browse restaurants, order meals with real-time tracking, payment integration, and delivery notifications.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "GPS", "Payment"],
      github: "https://github.com/Alaa-Al-Googa/food-delivery-app",
      demo: "https://food-delivery-demo.com",
    },
    {
      id: "ecommerce",
      title: "E-Commerce App",
      description: "Online shopping platform with cart management, secure payments, order tracking, and customer reviews.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Flutter", "Cart", "Payment"],
      github: "https://github.com/Alaa-Al-Googa/ecommerce-app",
      demo: "https://ecommerce-app-demo.com",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-secondary-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto mb-4"></div>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Explore my portfolio of mobile applications built with Flutter, showcasing diverse functionalities and modern design principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-primary-dark rounded-xl overflow-hidden hover-lift group"
              data-testid={`project-${project.id}`}
            >
              <img
                src={project.image}
                alt={`${project.title} Interface`}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                data-testid={`img-${project.id}`}
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-white" data-testid={`title-${project.id}`}>
                  {project.title}
                </h3>
                <p className="text-text-muted mb-4 text-sm" data-testid={`description-${project.id}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-accent-gold text-primary-dark text-xs rounded-full"
                      data-testid={`tag-${project.id}-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-gold hover:text-yellow-500 transition-colors"
                    data-testid={`link-github-${project.id}`}
                  >
                    <i className="fab fa-github text-lg"></i>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-gold hover:text-yellow-500 transition-colors"
                    data-testid={`link-demo-${project.id}`}
                  >
                    <i className="fas fa-external-link-alt text-lg"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Alaa-Al-Googa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 border-2 border-accent-gold text-accent-gold rounded-full font-semibold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
            data-testid="button-view-all-projects"
          >
            View All Projects
            <i className="fas fa-arrow-right ml-2"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
