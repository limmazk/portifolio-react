import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '🎨',
      title: 'Design Criativo',
      description: 'Interfaces modernas e intuitivas que encantam os usuários'
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Aplicações rápidas e otimizadas para a melhor experiência'
    },
    {
      icon: '📱',
      title: 'Responsivo',
      description: 'Funciona perfeitamente em todos os dispositivos e tamanhos de tela'
    },
    {
      icon: '🚀',
      title: 'Inovação',
      description: 'Sempre utilizando as tecnologias mais modernas e eficientes'
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-16 animate-fade-in">
          Por que escolher
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"> nossos serviços?</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:scale-105 transform transition-all duration-300 hover:bg-white/20 animate-slide-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="text-6xl mb-4 animate-bounce-in" style={{ animationDelay: `${index * 200 + 300}ms` }}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
