import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Lightbulb, Heart } from 'lucide-react'; // Using valid Lucide icons
import { teamMembers } from '../utils/data';
import Card from '../components/Card';

/**
 * @typedef {Object} TeamMemberCardProps
 * @property {string} image - URL to the team member's image.
 * @property {string} name - Name of the team member.
 * @property {string} role - Role or title of the team member.
 * @property {Object} social - Social media links.
 * @property {string} [social.linkedin] - LinkedIn profile URL.
 */

/**
 * TeamMemberCard component for displaying individual team members.
 * @param {TeamMemberCardProps} props
 */
const TeamMemberCard = ({ image, name, role, social }) => {
  return (
    <Card className="text-center p-6" hoverEffect>
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-dark mb-1">{name}</h3>
      <p className="text-primary text-sm mb-3">{role}</p>
      {social.linkedin && (
        <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name}'s LinkedIn`} className="text-gray-500 hover:text-primary transition-colors">
          <Lightbulb className="h-5 w-5 inline-block" /> {/* Using Lightbulb as a placeholder for a 'professional' icon */}
        </a>
      )}
    </Card>
  );
};

/**
 * About page component.
 */
const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for About */}
      <section className="relative bg-primary text-white py-20 md:py-32 text-center overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Tentang CV Ikah Mandiri Sejahtera
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Dedikasi kami untuk kualitas dan inovasi dalam setiap cetakan dan penerbitan.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-dark mb-6 text-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Kisah Kami
          </motion.h2>
          <motion.p
            className="text-lg text-gray-700 mb-4 leading-relaxed"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2 }}
          >
            Didirikan dengan semangat untuk mendukung literasi dan kreativitas, CV Ikah Mandiri Sejahtera telah berkembang menjadi salah satu penerbit dan percetakan terkemuka. Sejak awal, kami berkomitmen untuk menyediakan layanan berkualitas tinggi, dari konsep awal hingga produk jadi, memastikan setiap karya memiliki dampak maksimal.
          </motion.p>
          <motion.p
            className="text-lg text-gray-700 leading-relaxed"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 }}
          >
            Kami percaya bahwa setiap cerita layak untuk diceritakan dan setiap ide layak untuk dicetak dengan sempurna. Dengan teknologi modern dan tim ahli, kami siap menjadi mitra terpercaya Anda.
          </motion.p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-gray-100">
        <div className="container mx-auto text-center max-w-5xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-dark mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Misi, Visi, dan Nilai Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.1 }}
            >
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Visi</h3>
              <p className="text-gray-600">Menjadi perusahaan penerbitan dan percetakan terdepan yang inovatif dan terpercaya di Indonesia.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.3 }}
            >
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Misi</h3>
              <p className="text-gray-600">Menyediakan layanan penerbitan dan percetakan berkualitas tinggi dengan harga kompetitif, serta membangun hubungan jangka panjang dengan klien.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.5 }}
            >
              <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Nilai</h3>
              <p className="text-gray-600">Integritas, Kualitas, Inovasi, Pelayanan Prima, dan Tanggung Jawab Sosial.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-dark mb-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Tim Kami
          </motion.h2>
          <motion.p
            className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2 }}
          >
            Dibalik setiap proyek sukses adalah tim profesional yang berdedikasi dan berpengalaman.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1 }}
              >
                <TeamMemberCard {...member} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;