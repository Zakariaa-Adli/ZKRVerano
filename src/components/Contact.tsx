/*
 * ZKR VERANO — Footer (Contact)
 * Magazine Noir aesthetic (Project B design):
 * - Large editorial sign-off headline
 * - Social links with hairline hover
 * - Subtle year/brand line
 */
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LINKS = [
  { label: "X", href: "https://x.com/zkr_ad" },
  { label: "WHATSAPP", href: "https://wa.me/212657516301" },
  { label: "GITHUB", href: "https://github.com/zr7791474-blip" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/zkr_ad" },
  {
    label: "EMAIL",
    href: "mailto:zr7791474@gmail.com?subject=Project%20Inquiry",
  },
];

export default function Contact() {
  const reduced = useReducedMotion();

  return (
    <footer
      aria-label="Contact"
      className="relative px-6 md:px-10 lg:px-14 pt-28 pb-16 bg-[#0a0a0a] border-t border-[var(--color-sand)]/8"
    >
      {/* Sign-off */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-20">
        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="editorial-display text-[10vw] md:text-[4.2vw] leading-[1.05] text-[var(--color-warm-white)] max-w-2xl"
        >
          End of this
          <br />
          summer's archive.
        </motion.p>

        <span className="editorial-label text-[var(--color-sand-faint)] shrink-0 pb-2">
          MORE TO COME
        </span>
      </div>

      {/* Social links + brand */}
      <div className="border-t border-[var(--color-sand)]/8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <ul role="list" className="flex flex-wrap gap-x-8 gap-y-3">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="hairline-draw editorial-label text-[var(--color-sand-dim)] hover:text-[var(--color-warm-white)] pb-1 transition-colors duration-300"
                aria-label={link.href.startsWith("mailto:") ? "Email Zakaria" : `${link.label} — opens in a new tab`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="editorial-label text-[var(--color-sand-faint)]">
          ZKR VERANO — BY ZAKARIA — 2026
        </p>
      </div>
    </footer>
  );
}
