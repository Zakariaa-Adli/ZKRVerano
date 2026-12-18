/*
 * ZKR VERANO — Footer
 * The closing sign-off of the archive: one large serif line, the personal
 * links, and the brand rule. Always on ink, so every room ends on the same
 * dark note.
 */
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LINKS = [
  { label: "X", href: "https://x.com/zkr_ad" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/zkr_ad" },
  { label: "GITHUB", href: "https://github.com/zr7791474-blip" },
  { label: "WHATSAPP", href: "https://wa.me/212657516301" },
  { label: "EMAIL", href: "mailto:zr7791474@gmail.com?subject=Project%20Inquiry" },
];

export default function Contact() {
  const reduced = useReducedMotion();

  return (
    <footer aria-label="Contact" className="relative bg-ink text-foam border-t border-white/10">
      <div className="shell pt-20 md:pt-28 pb-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16 md:mb-20">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="display italic text-[13vw] md:text-[5vw] leading-[0.98] max-w-2xl"
          >
            End of this
            <br />
            summer&rsquo;s archive.
          </motion.p>

          <div className="md:text-right shrink-0">
            <span className="label text-muted-dark block mb-3">MORE TO COME</span>
            <a
              href="mailto:zr7791474@gmail.com?subject=Project%20Inquiry"
              className="hairline-draw inline-flex items-center min-h-11 text-lg text-foam hover:text-cyan transition-colors"
            >
              Say hello
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <ul role="list" className="flex flex-wrap gap-x-4 gap-y-1">
            {LINKS.map((link) => {
              const mail = link.href.startsWith("mailto:");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={mail ? undefined : "_blank"}
                    rel={mail ? undefined : "noopener noreferrer"}
                    className="label inline-flex items-center justify-center min-h-11 min-w-11 text-muted-dark hover:text-foam transition-colors"
                    aria-label={mail ? "Email Zakaria" : `${link.label} — opens in a new tab`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="label text-muted-dark">ZKR VERANO — BY ZAKARIA — 2026</p>
        </div>
      </div>
    </footer>
  );
}
