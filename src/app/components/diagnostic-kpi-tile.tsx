import { Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

interface DiagnosticKPITileProps {
  title: string;
  value: string;
  subtitle?: string;
  tooltip?: string;
  onClick?: () => void;
}

export function DiagnosticKPITile({
  title,
  value,
  subtitle,
  tooltip,
  onClick
}: DiagnosticKPITileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-white rounded-lg border border-gray-200 h-[160px] p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col text-left w-full ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-[11px] font-medium leading-4 text-gray-600 min-h-[2.5rem]">{title}</h4>
        {tooltip ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="shrink-0">
                  <Info className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </span>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-sm">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : null}
      </div>
      <div className="text-2xl font-bold text-gray-900 mt-auto mb-1">{value}</div>
      {subtitle && (
        <div className="text-xs text-gray-500">{subtitle}</div>
      )}
    </button>
  );
}
