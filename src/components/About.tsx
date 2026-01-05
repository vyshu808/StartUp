import { motion } from 'framer-motion';
import { Users, Target, Award, Zap } from 'lucide-react';
import Section from './Section';

export default function About() {
  const stats = [
    { number: '150+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '8+', label: 'Years Experience' },
    { number: '25+', label: 'Team Members' }
  ];

  const values = [
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our priority. We work closely with you to understand and exceed your expectations.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We deliver measurable outcomes that drive growth and create lasting value for your business.'
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in code quality, design, and user experience.'
    },
    {
      icon: Zap,
      title: 'Innovation First',
      description: 'We leverage cutting-edge technologies to build future-proof solutions.'
    }
  ];

  return (
    <Section id="about" background="white">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About TechForge
          </h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            We are a team of passionate developers, designers, and strategists dedicated to building exceptional digital experiences. Since 2016, we've helped businesses of all sizes transform their ideas into successful software solutions.
          </p>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Our expertise spans across web development, mobile applications, cloud infrastructure, and enterprise software. We pride ourselves on our ability to understand complex business challenges and deliver elegant, scalable solutions.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            With a track record of successful projects across fintech, healthcare, e-commerce, and more, we bring both technical excellence and industry knowledge to every engagement.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white shadow-xl"
            >
              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-blue-100 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Core Values
        </h3>
        <p className="text-xl text-gray-600">
          The principles that guide everything we do
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((value, index) => {
          const Icon = value.icon;
          return (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon size={32} className="text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
