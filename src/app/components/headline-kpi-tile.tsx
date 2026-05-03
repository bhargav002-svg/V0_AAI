import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

interface HeadlineKPITileProps {
  title: string;
  value: string;
  ragStatus: 'green' | 'amber' | 'red';
  secondary?: string;
  delta?: {
    value: string;
    direction: 'up' | 'down';
    label: string;
  };
  tooltip: string;
  inverted?: boolean;
  onClick?: () => void;
}

export function HeadlineKPITile({
  title,
  value,
  ragStatus,
  secondary,
  delta,
  tooltip,
  inverted = false,
  onClick
}: HeadlineKPITileProps) {
  const getRAGColor = () => {
    if (inverted) {
      if (ragStatus === 'green') return 'text-red-600 bg-red-50 border-red-200';
      if (ragStatus === 'amber') return 'text-amber-600 bg-amber-50 border-amber-200';
      return 'text-green-600 bg-green-50 border-green-200';
    }
    if (ragStatus === 'green') return 'text-green-600 bg-green-50 border-green-200';
    if (ragStatus === 'amber') return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRAGBadgeColor = () => {
    if (inverted) {
      if (ragStatus === 'green') return 'bg-red-100 text-red-700';
      if (ragStatus === 'amber') return 'bg-amber-100 text-amber-700';
      return 'bg-green-100 text-green-700';
    }
    if (ragStatus === 'green') return 'bg-green-100 text-green-700';
    if (ragStatus === 'amber') return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  };

  const getDeltaColor = () => {
    if (!delta) return '';
    if (inverted) {
      return delta.direction === 'up' ? 'text-red-600' : 'text-green-600';
    }
    return delta.direction === 'up' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-white rounded-lg border-2 ${getRAGColor()} p-6 shadow-sm hover:shadow-md transition-shadow min-h-[180px] flex flex-col text-left w-full ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Info className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              </span>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-sm">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-4xl font-bold">{value}</span>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getRAGBadgeColor()}`}>
          {ragStatus.toUpperCase()}
        </span>
      </div>

      <div className="text-sm text-gray-500 mb-2 min-h-[20px]">
        {secondary || '\u00A0'}
      </div>

      {delta && (
        <div className="flex items-center gap-1 text-sm mt-auto">
          {delta.direction === 'up' ? (
            <TrendingUp className={`h-4 w-4 ${getDeltaColor()}`} />
          ) : (
            <TrendingDown className={`h-4 w-4 ${getDeltaColor()}`} />
          )}
          <span className={getDeltaColor()}>{delta.value}</span>
          <span className="text-gray-500">{delta.label}</span>
        </div>
      )}
    </button>
  );
}
