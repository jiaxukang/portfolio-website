import { motion } from 'framer-motion';
import CV from '../../assets/cv.pdf';

const CTA = () => {
  return (
    <div className="mt-10 flex justify-center gap-5">
      <motion.a
        href={CV}
        download
        className="btn-ghost"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        Download CV
      </motion.a>
      <motion.a
        href="#contact"
        className="btn-neon"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        Let us Talk
      </motion.a>
    </div>
  );
};

export default CTA;
