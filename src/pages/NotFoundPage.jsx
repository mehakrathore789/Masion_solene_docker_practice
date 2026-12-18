import React from 'react';
import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <Flame className="h-10 w-10 text-[#B86B35]" />
      <span className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#7A6D61]">
        404 · Page Not Found
      </span>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17]">
        This corner of the atelier is unlit
      </h1>
      <p className="mt-3 text-sm text-[#4A3F35]">
        Return to the main showroom to browse small-batch botanical candles or blend
        your own vessel.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-[#1F1A17] px-7 py-3 text-xs font-medium text-[#FAF7F2] hover:bg-[#B86B35] transition"
      >
        Return Home
      </Link>
    </div>
  );
}
