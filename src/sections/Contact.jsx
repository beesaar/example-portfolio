import { useState } from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlinePaperAirplane } from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { profile } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 2400);
    }, 1200);
  };

  const contactItems = [
    { icon: HiOutlineMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: HiOutlinePhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    { icon: HiOutlineLocationMarker, label: 'Location', value: profile.location, href: null },
  ];

  const socials = [
    { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
    { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: FiInstagram, href: profile.social.instagram, label: 'Instagram' },
  ];

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Let's connect"
          title="Contact"
          subtitle="Whether it is a new project or a quick hello, I am always open to collaborating."
          align="left"
        />

        <div className="grid gap-10 xl:grid-cols-[0.9fr_1fr] min-w-0">
          <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow transition-all duration-700 ease-out min-w-0">
            <p className="text-smoke leading-relaxed break-words whitespace-normal">
              I respond quickly to thoughtful messages. Use any of the contact options below, or send a note through the form.
            </p>
            <div className="mt-10 space-y-4 min-w-0">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 min-w-0"
                >
                  <div className="flex items-center gap-3 text-smoke min-w-0">
                    <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-3xl bg-violet-neon/10 text-violet-neon">
                      <item.icon className="text-lg" />
                    </span>
                    <span className="uppercase tracking-[0.24em] text-xs text-smoke/70 break-words whitespace-normal">
                      {item.label}
                    </span>
                  </div>
                  {item.href ? (
                    <a href={item.href} className="text-mist text-sm break-words whitespace-normal w-full hover:text-violet-neon transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-mist text-sm break-words whitespace-normal w-full">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="h-12 w-12 rounded-3xl bg-white/5 flex items-center justify-center text-smoke transition-colors hover:bg-violet-neon/10 hover:text-violet-neon"
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow transition-all duration-700 ease-out min-w-0"
          >
            <div className="grid gap-5 sm:grid-cols-2 min-w-0">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="mt-5 min-w-0">
              <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} required />
            </div>
            <div className="mt-5 min-w-0">
              <Field
                label="Message"
                name="message"
                as="textarea"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mt-6">
              <Button type="submit" loading={status === 'sending'} icon={HiOutlinePaperAirplane}>
                {status === 'sent' ? 'Message Sent' : 'Send Message'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', as = 'input', ...rest }) {
  const Component = as;
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-smoke mb-2">{label}</span>
      <Component
        name={name}
        type={as === 'input' ? type : undefined}
        className="w-full rounded-3xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-mist placeholder:text-smoke/50 focus:border-violet-neon/60 focus:bg-white/[0.07] outline-none transition-colors duration-300 resize-none"
        {...rest}
      />
    </label>
  );
}
