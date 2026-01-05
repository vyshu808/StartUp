import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Section from './Section';

export default function Projects() {
  const projects = [
    {
      title: 'FinTech Dashboard',
      category: 'SaaS Platform',
      description: 'Real-time financial analytics platform with advanced data visualization and reporting capabilities.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Node.js', 'PostgreSQL']
    },
    {
      title: 'Healthcare Portal',
      category: 'Web Application',
      description: 'Secure patient management system with appointment scheduling and telemedicine features.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Vue.js', 'Python', 'HIPAA']
    },
    {
      title: 'E-Commerce Platform',
      category: 'SaaS',
      description: 'Multi-vendor marketplace with inventory management, payment processing, and analytics.',
      image: 'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'Stripe', 'AWS']
    },
    {
      title: 'Analytics Dashboard',
      category: 'Dashboard',
      description: 'Enterprise-grade business intelligence platform with customizable widgets and reports.',
      image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'D3.js', 'MongoDB']
    },
    {
      title: 'Project Management',
      category: 'SaaS',
      description: 'Collaborative project management tool with task tracking, time logging, and team communication.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['TypeScript', 'GraphQL', 'Redis']
    },
    {
      title: 'CRM Solution',
      category: 'Web App',
      description: 'Customer relationship management system with sales pipeline, automation, and reporting.',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Angular', 'NestJS', 'MySQL']
    }
  ];

  return (
    <Section id="projects" background="gradient">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Projects
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Delivering excellence across diverse industries
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                >
                  View Project <ExternalLink size={18} />
                </motion.button>
              </div>
            </div>

            <div className="p-6">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                {project.category}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
