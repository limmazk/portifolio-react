import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-commerce Moderno',
      description: 'Plataforma completa de vendas online com design responsivo',
      tech: ['React', 'Node.js', 'MongoDB'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'App de Fitness',
      description: 'Aplicativo mobile para acompanhamento de exercícios',
      tech: ['React Native', 'Firebase', 'Redux'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Painel administrativo com gráficos e relatórios em tempo real',
      tech: ['Vue.js', 'D3.js', 'Express'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Landing Page',
      description: 'Site institucional com animações e design responsivo',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-16 animate-fade-in">
          Nossos
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"> Projetos</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-lg hover:scale-105 transform transition-all duration-500 animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              
              <div className="relative p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-white/20 rounded-full text-sm text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button 
                  onClick={() => alert(`Visualizando projeto: ${project.title}`)}
                  className="text-white font-semibold hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"
                >
                  Ver Projeto
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
