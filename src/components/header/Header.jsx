import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import CTA from './CTA';
import ME from '../../assets/img3.png';
import HeaderSocials from './HeaderSocials';
import { useWebGLEnabled } from '../../lib/useWebGLEnabled';
import { fadeUp, staggerContainer } from '../../lib/motion';

const SpaceBackground = lazy(() => import('./SpaceBackground'));

const Header = () => {
  const webglEnabled = useWebGLEnabled();

  return (
    <header id="header" className="relative h-screen overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-nebula-glow"
        aria-hidden="true"
      />
      {webglEnabled && (
        <Suspense fallback={null}>
          <SpaceBackground />
        </Suspense>
      )}

      <motion.div
        className="relative mx-auto flex h-full w-[75%] flex-col items-center pt-28 text-center max-lg:w-[86%] max-sm:w-[90%]"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h5 variants={fadeUp} className="tracking-widest text-ink-secondary">
          Hello I'm
        </motion.h5>
        <motion.h1
          variants={fadeUp}
          className="mt-2 font-display text-5xl font-bold text-gradient max-sm:text-4xl"
        >
          Felix Ken
        </motion.h1>
        <motion.h5 variants={fadeUp} className="mt-2 text-ink-muted">
          Full-Stack Software Engineer
        </motion.h5>

        <motion.div variants={fadeUp}>
          <CTA />
        </motion.div>

        <HeaderSocials />

        <motion.div
          variants={fadeUp}
          className="mt-16 w-[22rem] max-w-full overflow-hidden rounded-t-[12rem] bg-gradient-to-b from-cyan/60 via-violet/25 to-transparent px-6 pb-6 shadow-neon max-sm:w-64"
        >
          <img src={ME} alt="Felix Ken" />
        </motion.div>

        <a
          href="#contact"
          className="absolute -right-9 bottom-20 rotate-90 text-sm font-light text-ink-muted hover:text-cyan max-sm:hidden"
        >
          Scroll Down
        </a>
      </motion.div>
    </header>
  );
};

export default Header;
