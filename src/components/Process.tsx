import { motion } from 'framer-motion';
import { Search, Pencil, Code, Rocket, Headphones } from 'lucide-react';
import Section from './Section';

export default function Process() {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Discover',
      description: 'We analyze your business goals, target audience, and technical requirements to create a strategic roadmap.'
    },
    {
      icon: Pencil,
      number: '02',
      title: 'Design',
      description: 'Our designers craft intuitive interfaces and engaging user experiences that align with your brand.'
    },
    {
      icon: Code,
      number: '03',
      title: 'Develop',
      description: 'Expert developers build your solution using cutting-edge technologies and best practices.'
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Deploy',
      description: 'We launch your product with comprehensive testing and optimization for peak performance.'
    },
    {
      icon: Headphones,
      number: '05',
      title: 'Support',
      description: 'Ongoing maintenance, updates, and support to ensure your solution continues to excel.'
    }
  ];

  return (
    <Section id="process" background="white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Process
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A proven methodology that delivers exceptional results
        </p>
      </motion.div>

      <div className="relative">
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600 transform -translate-x-1/2" />

        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className={`flex flex-col lg:flex-row items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'lg:justify-end' : 'lg:justify-start'} justify-center`}>
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                          <Icon size={24} className="text-white" />
                        </div>
                        <span className="text-5xl font-bold text-blue-100">{step.number}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden lg:block w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full border-4 border-white shadow-lg z-10" />

                  <div className="flex-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
