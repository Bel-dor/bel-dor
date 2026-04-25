import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const cities = [
  { name: 'Чехов', slug: 'chekhov', projects: 48 },
  { name: 'Подольск', slug: 'podolsk', projects: 35 },
  { name: 'Москва', slug: 'moscow', projects: 120 },
  { name: 'Серпухов', slug: 'serpukhov', projects: 28 },
  { name: 'Домодедово', slug: 'domodedovo', projects: 22 },
  { name: 'Ступино', slug: 'stupino', projects: 19 },
  { name: 'Кашира', slug: 'kashira', projects: 15 },
  { name: 'Протвино', slug: 'protvino', projects: 12 },
  { name: 'Чехово', slug: 'chekovo', projects: 18 },
  { name: 'Климовск', slug: 'klimovsk', projects: 14 },
  { name: 'Щёлково', slug: 'shchelkovo', projects: 25 },
  { name: 'Балашиха', slug: 'balashikha', projects: 32 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export default function Cities() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-accent-primary rounded-full filter blur-3xl opacity-5"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-accent-secondary rounded-full filter blur-3xl opacity-5"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Работаем во всём <span className="gradient-text">регионе</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Аренда спецтехники в 12+ городах. Доставка за 2 часа в любую точку области.
          </p>
        </motion.div>

        {/* Cities Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {cities.map((city) => (
            <motion.div
              key={city.slug}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Link href={`/cities/${city.slug}`}> 
                <div className="glass p-6 h-full flex flex-col items-center justify-center text-center cursor-pointer hover:border-accent-primary transition-colors duration-300">
                  {/* City Icon */}
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-accent-primary to-accent-secondary flex items-center justify-center mb-4 group-hover:shadow-neon-orange transition-shadow">
                    <svg
                      className="w-6 h-6 text-dark-900"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                    </svg>
                  </div>

                  {/* City Name */}
                  <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                    {city.name}
                  </h3>

                  {/* Projects Count */}
                  <p className="text-sm text-gray-400">
                    {city.projects} выполненных проектов
                  </p>

                  {/* Arrow */}
                  <svg
                    className="w-5 h-5 mt-4 text-accent-primary group-hover:translate-x-2 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/cities">
            <button className="btn-primary text-lg">
              Посмотреть все города →
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}