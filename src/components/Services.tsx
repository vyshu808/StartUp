import { motion } from 'framer-motion';
import { Code2, Palette, Cloud, BarChart3, Smartphone, Lock } from 'lucide-react';
import Section from './Section';
import Card from './Card';

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Build lightning-fast, responsive websites using modern frameworks like React, Vue, and Next.js.'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Create stunning, user-friendly interfaces that engage users and drive conversions.'
    },
    {
      icon: Cloud,
      title: 'SaaS Development',
      description: 'Develop scalable Software-as-a-Service platforms with robust infrastructure and security.'
    },
    {
      icon: BarChart3,
      title: 'Dashboard & Analytics',
      description: 'Build powerful data visualization and analytics dashboards for actionable insights.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Solutions',
      description: 'Create cross-platform mobile applications that deliver native-like experiences.'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Implement industry-leading security practices to protect your data and users.'
    }
  ];

  return (
    <Section id="services" background="gray">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Services
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Comprehensive solutions tailored to your business needs
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
