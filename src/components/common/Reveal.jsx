import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion';

export const RevealGroup = ({ children, className }) => (
  <motion.div
    className={className}
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
  >
    {children}
  </motion.div>
);

export const Reveal = ({ children, className, ...rest }) => (
  <motion.div className={className} variants={fadeUp} {...rest}>
    {children}
  </motion.div>
);
