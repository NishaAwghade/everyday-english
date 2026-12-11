import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-ivory-300 bg-ivory-200/60 text-forest-800">
      <div className="container-page py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 text-forest-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-600 text-white">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-semibold">Everyday English</span>
            </Link>
            <p className="text-sm leading-relaxed text-forest-700">
              Learn • Practise • Grow. Clear English explanations, practical real-life dialogues,
              and guided exercises for learners at every stage.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-sage-700">
              Core Skills
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/learn" className="hover:text-sage-700 hover:underline">
                  Learning Paths (A1–C2)
                </Link>
              </li>
              <li>
                <Link to="/vocabulary" className="hover:text-sage-700 hover:underline">
                  Vocabulary Builder
                </Link>
              </li>
              <li>
                <Link to="/grammar" className="hover:text-sage-700 hover:underline">
                  Systematic Grammar
                </Link>
              </li>
              <li>
                <Link to="/speaking" className="hover:text-sage-700 hover:underline">
                  Speaking & Conversations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-sage-700">
              Comprehension & Practice
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/reading" className="hover:text-sage-700 hover:underline">
                  Reading Passages & Stories
                </Link>
              </li>
              <li>
                <Link to="/writing" className="hover:text-sage-700 hover:underline">
                  Writing & Emails
                </Link>
              </li>
              <li>
                <Link to="/listening" className="hover:text-sage-700 hover:underline">
                  Listening & Dictation
                </Link>
              </li>
              <li>
                <Link to="/practice" className="hover:text-sage-700 hover:underline">
                  Interactive Quizzes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-sage-700">
              Your Learning
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/daily" className="hover:text-sage-700 hover:underline">
                  Daily Learning Challenge
                </Link>
              </li>
              <li>
                <Link to="/progress" className="hover:text-sage-700 hover:underline">
                  My Progress & Saved Words
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-sage-700 hover:underline">
                  Search Curriculum
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-sage-700 hover:underline">
                  Sign In / Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ivory-300 pt-6 text-xs text-forest-700 sm:flex-row sm:items-center">
          <p>© {year} Everyday English. Designed for clear, accessible English education.</p>
          <p>Free open exploration — optional account for progress and saved words.</p>
        </div>
      </div>
    </footer>
  );
}
