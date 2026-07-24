import { useRef } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { TbBrandWechat } from "react-icons/tb";
import emailjs from "@emailjs/browser";
import { Reveal, RevealGroup } from "../common/Reveal";

const inputClass =
  "w-full rounded-xl border border-cyan/15 bg-space-raised/60 p-4 text-ink-primary placeholder:text-ink-muted backdrop-blur-md transition-all duration-300 focus:border-cyan focus:shadow-glow-sm";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gtjxhqa",
        "template_7nij3ah",
        form.current,
        "GVWxFdr1aZ-AfNKdL"
      )
      .then(
        (result) => {
          console.log(result.text);
        },
        (error) => {
          console.log(error.text);
        }
      );
    e.target.reset();
  };

  return (
    <section id="contact" className="section-shell">
      <div className="section-heading">
        <h5>Get In Touch</h5>
        <h2 className="text-gradient">Contact Me</h2>
      </div>
      <RevealGroup className="grid grid-cols-[1fr_1.5fr] items-start gap-10 max-lg:grid-cols-1">
        <Reveal className="flex flex-col gap-4 max-lg:flex-row max-sm:flex-col">
          <article className="glass-card glass-card-hover flex-1 p-6 text-center">
            <MdOutlineEmail className="mx-auto text-2xl text-cyan drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            <h4 className="mt-3 font-display">Email</h4>
            <h5 className="mt-1 break-all text-sm text-ink-muted">
              kangjiaxu0605@gmail.com
            </h5>
            <a
              href="mailto:kangjiaxu0605@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-cyan hover:text-violet"
            >
              Send a message
            </a>
          </article>
          <article className="glass-card glass-card-hover flex-1 p-6 text-center">
            <TbBrandWechat className="mx-auto text-2xl text-cyan drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            <h4 className="mt-3 font-display">Wechat</h4>
            <h5 className="mt-1 text-sm text-ink-muted">5445101</h5>
            <span className="mt-3 inline-block text-sm text-ink-muted">
              Add me on WeChat
            </span>
          </article>
        </Reveal>
        <Reveal>
        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            aria-label="Your Full Name"
            required
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email address"
            aria-label="Your Email address"
            required
            className={inputClass}
          />
          <textarea
            name="message"
            rows="7"
            placeholder="Your message"
            aria-label="Your message"
            required
            className={`${inputClass} resize-none`}
          ></textarea>
          <button type="submit" className="btn-neon">
            Send Message
          </button>
        </form>
        </Reveal>
      </RevealGroup>
    </section>
  );
};

export default Contact;
