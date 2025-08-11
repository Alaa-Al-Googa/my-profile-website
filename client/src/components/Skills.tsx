export default function Skills() {
  const skills = [
    { name: "Flutter & Dart", icon: "fas fa-mobile-alt", level: 95, proficiency: "Advanced" },
    { name: "Firebase Integration", icon: "fas fa-fire", level: 88, proficiency: "Advanced" },
    { name: "Hive & SQLite", icon: "fas fa-database", level: 85, proficiency: "Advanced" },
    { name: "REST APIs", icon: "fas fa-plug", level: 90, proficiency: "Advanced" },
    { name: "State Management (Bloc)", icon: "fas fa-layer-group", level: 85, proficiency: "Advanced" },
    { name: "MVVM Architecture", icon: "fas fa-sitemap", level: 80, proficiency: "Intermediate" },
    { name: "UI/UX Design", icon: "fas fa-palette", level: 85, proficiency: "Advanced" },
    { name: "Git & GitHub", icon: "fab fa-git-alt", level: 90, proficiency: "Advanced" },
  ];

  return (
    <section id="skills" className="py-20 bg-primary-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-secondary-dark p-6 rounded-xl hover-lift"
              data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <div className="flex items-center mb-4">
                <i className={`${skill.icon} text-3xl text-accent-gold mr-4`}></i>
                <h3 className="text-xl font-semibold">{skill.name}</h3>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div
                  className="skill-bar h-3 rounded-full"
                  style={{ width: `${skill.level}%` }}
                  data-testid={`skill-bar-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                ></div>
              </div>
              <span className="text-text-muted text-sm" data-testid={`skill-level-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                {skill.proficiency}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
