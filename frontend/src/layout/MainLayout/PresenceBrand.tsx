import { ScanFace } from 'lucide-react';

interface PresenceBrandProps {
  compact?: boolean;
}

const PresenceBrand = ({ compact = false }: PresenceBrandProps) => (
  <div
    className={`flex min-w-0 items-center gap-2.5 ${compact ? 'justify-center' : ''}`}
    aria-label="Presence Attendance Suite"
  >
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/20">
      <ScanFace size={20} color="#fff" />
    </div>
    {!compact && (
      <div className="min-w-0 leading-tight">
        <div className="truncate text-[15px] font-bold tracking-tight text-white">Presence</div>
        <div className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">Attendance Suite</div>
      </div>
    )}
  </div>
);

export default PresenceBrand;
