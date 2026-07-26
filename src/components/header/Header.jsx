import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import { useWebGLEnabled } from '../../lib/useWebGLEnabled';
import { fadeUp, staggerContainer } from '../../lib/motion';

const SpaceBackground = lazy(() => import('./SpaceBackground'));

const Header = () => {
  const webglEnabled = useWebGLEnabled();

  return (
    <header id="header" className="relative flex h-screen items-center overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-nebula-glow" aria-hidden="true" />
      {webglEnabled && (
        <Suspense fallback={null}>
          <SpaceBackground />
        </Suspense>
      )}

      <motion.div
        className="relative mx-auto flex w-[75%] flex-col items-center text-center max-lg:w-[86%] max-sm:w-[90%]"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h5 variants={fadeUp} className="text-sm uppercase tracking-[0.3em] text-ink-secondary">
          Hello, I'm
        </motion.h5>
        <motion.h1
          variants={fadeUp}
          className="mt-4 font-display font-bold leading-[0.95] text-gradient"
          style={{ fontSize: 'clamp(3rem, 11vw, 9rem)' }}
        >
          Felix Ken
        </motion.h1>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-xl text-ink-primary max-sm:text-base"
        >
          Senior Full Stack Developer &amp; Data Engineer
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-3 text-sm tracking-[0.15em] text-ink-muted"
        >
          Melbourne, VIC · Full Work Rights (485 Visa)
        </motion.p>

        <motion.div variants={fadeUp}>
          <CTA />
        </motion.div>

        <HeaderSocials />
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 max-sm:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.span
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="h-10 w-px bg-gradient-to-b from-transparent via-cyan/60 to-cyan shadow-glow-sm" />
          <span className="text-xs text-cyan">↓</span>
        </motion.span>
      </motion.a>
    </header>
  );
};

export default Header;
