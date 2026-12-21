import { ArrowUpRight } from 'lucide-react';
import { AppView } from './TopNav';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-[#CBD5E1] border-t border-[#1E293B] mt-auto">
      <div className="max-w-[1280px] mx-auto px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              FusionViva
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              EDM practical exam and viva voce guide for Autodesk Fusion 360 — covering mouse controls, all 12 sketch constraints, menu-by-menu feature lists, and rapid oral Q&A.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-white tracking-wide">
              Study Sections
            </p>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('guide')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Viva Lists & Constraints
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('mouse')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Mouse Controls & Hotkeys
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('features')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Features Reference
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('lab')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Interactive CAD Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('flashcards')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Viva Flashcards
                </button>
              </li>
            </ul>
          </div>

          {/* Developer credit & website */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-white tracking-wide">
              Developer
            </p>
            <div className="space-y-1.5">
              <p className="font-display text-lg font-bold text-white tracking-wide">
                VIJAYAN M
              </p>
              <p className="text-sm text-[#94A3B8]">
                Creator & Developer
              </p>
              <a
                href="https://crafthub.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
              >
                crafthub.ai.studio
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom legal / credit bar */}
        <div className="pt-6 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>
            © 2026 <span className="font-semibold text-white">VIJAYAN M</span>. Built for EDM Practical Exam Preparation.
          </p>
          <a
            href="https://crafthub.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            crafthub.ai.studio
          </a>
        </div>
      </div>
    </footer>
  );
}
