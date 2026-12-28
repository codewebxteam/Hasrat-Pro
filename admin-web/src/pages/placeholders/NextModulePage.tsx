import { Link } from 'react-router-dom';
import { Clock, ArrowLeft } from 'lucide-react';

interface NextModulePageProps {
  title: string;
  description: string;
  stepLabel: string;
}

export function NextModulePage({ title, description, stepLabel }: NextModulePageProps) {
  return (
    <div className="max-w-2xl mx-auto mt-10 rounded-3xl bg-white border border-slate-200 p-8 text-center shadow-xs">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-[#0F4C81]/10 text-[#0F4C81] flex items-center justify-center">
        <Clock className="h-7 w-7" />
      </div>
      <span className="mt-4 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488]">
        {stepLabel}
      </span>
      <h2 className="mt-3 text-2xl font-extrabold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B3B66] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
