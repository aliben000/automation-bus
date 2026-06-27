export default function Footer() {
  return (
    <footer className="relative border-t border-border-dark py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Wordmark */}
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-cream">
            Run on <em className="text-gold italic">Autopilot</em>
          </p>
          <p className="font-mono text-xs text-gold-muted tracking-wider uppercase mt-0.5">
            The 10 AI Tools That Replace a Full Team
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 font-mono text-xs text-gold-muted tracking-wider uppercase">
          <a
            href="mailto:contact@example.com"
            className="hover:text-gold transition-colors duration-200"
          >
            contact@example.com
          </a>
        </div>

        {/* Copyright */}
        <p className="font-mono text-xs text-gold-muted/50 tracking-wider text-center sm:text-right">
          © {new Date().getFullYear()} Run on Autopilot.
          <br className="sm:hidden" />
          {" "}All rights reserved.
        </p>
      </div>
    </footer>
  );
}
