import Link from "next/link"

export function FooterLinks() {
  return (
    <footer className="flex flex-col items-center justify-center gap-3 text-xs text-white/60">
      <div className="flex items-center gap-4">
        <Link href="/privacy" className="transition-colors hover:text-white">
          Privacy Policy
        </Link>
        <span className="text-white/30">•</span>
        <Link href="/terms" className="transition-colors hover:text-white">
          Terms & Conditions
        </Link>
      </div>
      <p className="text-white/40">Alignment AI. All rights reserved. NGLCC Certified Business.</p>
    </footer>
  )
}
