import CV from '../../assets/cv.pdf';

const CTA = () => {
  return (
    <div className="mt-10 flex justify-center gap-5">
      <a href={CV} download className="btn-ghost">
        Download CV
      </a>
      <a href="#contact" className="btn-neon">
        Let us Talk
      </a>
    </div>
  );
};

export default CTA;
