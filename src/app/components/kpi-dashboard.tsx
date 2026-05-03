import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { HeadlineKPITile } from './headline-kpi-tile';
import { DiagnosticKPITile } from './diagnostic-kpi-tile';
import { UserAppHeatmap } from './user-app-heatmap';
import { ApplicationBubbleChart } from './application-bubble-chart';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

type PeriodKey = 'weekly' | 'monthly' | 'quarterly';

type TrendPoint = {
  month: string;
  value: number;
};

type KpiDefinition = {
  id: string;
  title: string;
  tooltip: string;
  tier: 'headline' | 'diagnostic';
  groupId: string;
  ragStatus?: 'green' | 'amber' | 'red';
  inverted?: boolean;
  subtitleByPeriod?: Record<PeriodKey, string>;
  secondaryByPeriod?: Record<PeriodKey, string>;
  values: Record<PeriodKey, string>;
  deltaByPeriod?: Record<PeriodKey, { value: string; direction: 'up' | 'down'; label: string }>;
  trend: TrendPoint[];
};

const periodConfig: Record<PeriodKey, { label: string; days: number }> = {
  weekly: { label: 'Weekly', days: 7 },
  monthly: { label: 'Monthly', days: 30 },
  quarterly: { label: 'Quarterly', days: 90 },
};

const kpiDefinitions: KpiDefinition[] = [
  {
    id: 'ai-coverage-rate',
    title: 'AI Coverage Rate',
    tooltip: 'Percentage of team members actively using AI tools across the selected reporting window.',
    tier: 'headline',
    groupId: 'coverage',
    ragStatus: 'amber',
    values: {
      weekly: '62%',
      monthly: '68%',
      quarterly: '71%',
    },
    secondaryByPeriod: {
      weekly: '(31 of 50 users)',
      monthly: '(34 of 50 users)',
      quarterly: '(36 of 50 users)',
    },
    deltaByPeriod: {
      weekly: { value: '+6%', direction: 'up', label: 'vs last week' },
      monthly: { value: '+4%', direction: 'up', label: 'vs last month' },
      quarterly: { value: '+9%', direction: 'up', label: 'vs last quarter' },
    },
    trend: [
      { month: 'Feb', value: 54 },
      { month: 'Mar', value: 58 },
      { month: 'Apr', value: 62 },
    ],
  },
  {
    id: 'repeat-use-rate',
    title: 'Repeat-Use Rate',
    tooltip: 'Users engaging with AI tools repeatedly within the selected period.',
    tier: 'diagnostic',
    groupId: 'coverage',
    values: {
      weekly: '45%',
      monthly: '49%',
      quarterly: '52%',
    },
    subtitleByPeriod: {
      weekly: '≥3 days/week',
      monthly: '≥12 days/month',
      quarterly: '≥35 days/quarter',
    },
    trend: [
      { month: 'Feb', value: 39 },
      { month: 'Mar', value: 42 },
      { month: 'Apr', value: 45 },
    ],
  },
  {
    id: 'multi-app-usage-rate',
    title: 'Multi-App Usage Rate',
    tooltip: 'Share of users relying on two or more AI applications in the selected window.',
    tier: 'diagnostic',
    groupId: 'coverage',
    values: {
      weekly: '28%',
      monthly: '32%',
      quarterly: '36%',
    },
    subtitleByPeriod: {
      weekly: '≥2 AI apps',
      monthly: '≥2 AI apps',
      quarterly: '≥3 AI apps',
    },
    trend: [
      { month: 'Feb', value: 22 },
      { month: 'Mar', value: 25 },
      { month: 'Apr', value: 28 },
    ],
  },
  {
    id: 'ai-time-percent',
    title: 'AI Time % of Work Time',
    tooltip: 'Percentage of active work time spent in AI applications.',
    tier: 'headline',
    groupId: 'time',
    ragStatus: 'green',
    values: {
      weekly: '18%',
      monthly: '21%',
      quarterly: '24%',
    },
    deltaByPeriod: {
      weekly: { value: '+2%', direction: 'up', label: 'vs last week' },
      monthly: { value: '+3%', direction: 'up', label: 'vs last month' },
      quarterly: { value: '+5%', direction: 'up', label: 'vs last quarter' },
    },
    trend: [
      { month: 'Feb', value: 14 },
      { month: 'Mar', value: 16 },
      { month: 'Apr', value: 18 },
    ],
  },
  {
    id: 'average-daily-ai-time',
    title: 'Average Daily AI Time',
    tooltip: 'Average AI minutes per active user during the selected reporting window.',
    tier: 'diagnostic',
    groupId: 'time',
    values: {
      weekly: '22 min',
      monthly: '29 min',
      quarterly: '33 min',
    },
    subtitleByPeriod: {
      weekly: 'per person',
      monthly: 'per person',
      quarterly: 'per person',
    },
    trend: [
      { month: 'Feb', value: 18 },
      { month: 'Mar', value: 20 },
      { month: 'Apr', value: 22 },
    ],
  },
  {
    id: 'average-daily-power-user-time',
    title: 'Average Daily Ai Time of Power Users',
    tooltip: 'Power users are repeat users with more than 3 active AI days per week, usage across more than 2 AI apps, and total AI time in the top quartile.',
    tier: 'diagnostic',
    groupId: 'time',
    values: {
      weekly: '34 min',
      monthly: '41 min',
      quarterly: '46 min',
    },
    subtitleByPeriod: {
      weekly: 'per power user',
      monthly: 'per power user',
      quarterly: 'per power user',
    },
    trend: [
      { month: 'Feb', value: 28 },
      { month: 'Mar', value: 31 },
      { month: 'Apr', value: 34 },
    ],
  },
  {
    id: 'shadow-ai-coverage',
    title: 'Shadow AI Coverage',
    tooltip: 'Percentage of users interacting with unapproved AI applications.',
    tier: 'headline',
    groupId: 'shadow',
    ragStatus: 'amber',
    inverted: true,
    values: {
      weekly: '14%',
      monthly: '12%',
      quarterly: '10%',
    },
    secondaryByPeriod: {
      weekly: '(7 of 50 users)',
      monthly: '(6 of 50 users)',
      quarterly: '(5 of 50 users)',
    },
    deltaByPeriod: {
      weekly: { value: '-3%', direction: 'down', label: 'vs last week' },
      monthly: { value: '-2%', direction: 'down', label: 'vs last month' },
      quarterly: { value: '-4%', direction: 'down', label: 'vs last quarter' },
    },
    trend: [
      { month: 'Feb', value: 18 },
      { month: 'Mar', value: 16 },
      { month: 'Apr', value: 14 },
    ],
  },
  {
    id: 'shadow-ai-time-percent',
    title: 'Shadow AI Time %',
    tooltip: 'Share of overall AI time spent in unapproved applications.',
    tier: 'diagnostic',
    groupId: 'shadow',
    values: {
      weekly: '21%',
      monthly: '18%',
      quarterly: '16%',
    },
    subtitleByPeriod: {
      weekly: 'of total AI time',
      monthly: 'of total AI time',
      quarterly: 'of total AI time',
    },
    trend: [
      { month: 'Feb', value: 26 },
      { month: 'Mar', value: 23 },
      { month: 'Apr', value: 21 },
    ],
  },
  {
    id: 'shadow-ai-apps',
    title: 'Shadow AI Apps',
    tooltip: 'Number of distinct unapproved AI apps in active use.',
    tier: 'diagnostic',
    groupId: 'shadow',
    values: {
      weekly: '4 apps',
      monthly: '5 apps',
      quarterly: '6 apps',
    },
    subtitleByPeriod: {
      weekly: 'active this period',
      monthly: 'active this period',
      quarterly: 'active this period',
    },
    trend: [
      { month: 'Feb', value: 6 },
      { month: 'Mar', value: 5 },
      { month: 'Apr', value: 4 },
    ],
  },
];

const groupPresentation = {
  coverage: {
    border: 'border-amber-100',
    background: 'bg-white/80',
  },
  time: {
    border: 'border-emerald-100',
    background: 'bg-white/80',
  },
  shadow: {
    border: 'border-amber-100',
    background: 'bg-white/80',
  },
} as const;

export function KPIDashboard() {
  const [period, setPeriod] = useState<PeriodKey>('weekly');
  const [activeKpiId, setActiveKpiId] = useState<string | null>(null);

  const groupedKpis = useMemo(() => {
    return {
      coverage: kpiDefinitions.filter((kpi) => kpi.groupId === 'coverage'),
      time: kpiDefinitions.filter((kpi) => kpi.groupId === 'time'),
      shadow: kpiDefinitions.filter((kpi) => kpi.groupId === 'shadow'),
    };
  }, []);

  const activeKpi = activeKpiId ? kpiDefinitions.find((kpi) => kpi.id === activeKpiId) ?? null : null;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI Adoption KPI Dashboard</h1>
            <p className="text-gray-500 mt-1">Executive Snapshot & Detailed Analytics</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Reporting Window</div>
            <RadioGroup
              value={period}
              onValueChange={(value) => setPeriod(value as PeriodKey)}
              className="flex gap-5"
            >
              {Object.entries(periodConfig).map(([key, config]) => (
                <label key={key} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <RadioGroupItem value={key} />
                  <span>{config.label}</span>
                </label>
              ))}
            </RadioGroup>
            <p className="mt-3 text-xs text-gray-500">
              Weekly = last 7 days, Monthly = last 30 days, Quarterly = last 90 days
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4">Executive Snapshot</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(['coverage', 'time', 'shadow'] as const).map((groupKey) => {
              const kpis = groupedKpis[groupKey];
              const headline = kpis.find((kpi) => kpi.tier === 'headline');
              const diagnostics = kpis.filter((kpi) => kpi.tier === 'diagnostic');

              if (!headline) return null;

              return (
                <div
                  key={groupKey}
                  className={`space-y-4 rounded-2xl border p-4 shadow-sm ${groupPresentation[groupKey].border} ${groupPresentation[groupKey].background}`}
                >
                  <HeadlineKPITile
                    title={headline.title}
                    value={headline.values[period]}
                    ragStatus={headline.ragStatus ?? 'amber'}
                    secondary={headline.secondaryByPeriod?.[period]}
                    delta={headline.deltaByPeriod?.[period]}
                    tooltip={headline.tooltip}
                    inverted={headline.inverted}
                    onClick={() => setActiveKpiId(headline.id)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    {diagnostics.map((kpi) => (
                      <DiagnosticKPITile
                        key={kpi.id}
                        title={kpi.title}
                        value={kpi.values[period]}
                        subtitle={kpi.subtitleByPeriod?.[period]}
                        tooltip={kpi.tooltip}
                        onClick={() => setActiveKpiId(kpi.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4">Layer 2: Deep Dive Analytics</h2>

          <div className="mb-8">
            <ApplicationBubbleChart periodLabel={periodConfig[period].label} />
          </div>

          <div>
            <UserAppHeatmap periodLabel={periodConfig[period].label} periodDays={periodConfig[period].days} />
          </div>
        </div>
      </div>

      <Dialog open={Boolean(activeKpi)} onOpenChange={(open) => !open && setActiveKpiId(null)}>
        <DialogContent className="sm:max-w-3xl">
          {activeKpi ? (
            <>
              <DialogHeader>
                <DialogTitle>{activeKpi.title} Trend</DialogTitle>
                <DialogDescription>
                  Last 3 months trend for {activeKpi.title.toLowerCase()}.
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Current value</div>
                    <div className="text-3xl font-bold text-gray-900 mt-1">{activeKpi.values[period]}</div>
                  </div>
                </div>

                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={activeKpi.trend} margin={{ top: 20, right: 24, bottom: 10, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <RechartsTooltip />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={{ fill: '#2563eb', r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
