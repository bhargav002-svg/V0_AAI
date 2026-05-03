import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis, ReferenceLine } from 'recharts';
import { AlertTriangle } from 'lucide-react';

// Mock data for bubble chart - spread across all quadrants
const appData = [
  // Q1 - Broad & Deep Usage (More users + More avg daily time)
  {
    name: 'GitHub Copilot',
    users: 32,
    avgDailyTime: 48,
    totalWeeklyTime: 10752,  // Large bubble
    type: 'approved',
    movement: 'up',
    prevQuadrant: 'Q4',
    currQuadrant: 'Q1'
  },
  {
    name: 'ChatGPT Enterprise',
    users: 28,
    avgDailyTime: 42,
    totalWeeklyTime: 8232,  // Large bubble
    type: 'approved',
    movement: 'stable',
    prevQuadrant: 'Q1',
    currQuadrant: 'Q1'
  },
  {
    name: 'Microsoft 365 AI',
    users: 25,
    avgDailyTime: 38,
    totalWeeklyTime: 6650,  // Medium-large bubble
    type: 'approved',
    movement: 'up',
    prevQuadrant: 'Q4',
    currQuadrant: 'Q1'
  },

  // Q2 - Concentrated / Power Usage (Fewer users + More avg daily time)
  {
    name: 'Claude.ai',
    users: 8,
    avgDailyTime: 55,
    totalWeeklyTime: 3080,  // Medium bubble
    type: 'shadow',
    movement: 'up',
    prevQuadrant: 'Q3',
    currQuadrant: 'Q2'
  },
  {
    name: 'Midjourney',
    users: 5,
    avgDailyTime: 62,
    totalWeeklyTime: 2170,  // Small-medium bubble
    type: 'shadow',
    movement: 'up',
    prevQuadrant: 'Q3',
    currQuadrant: 'Q2'
  },
  {
    name: 'Jasper AI',
    users: 6,
    avgDailyTime: 45,
    totalWeeklyTime: 1890,  // Small-medium bubble
    type: 'approved',
    movement: 'stable',
    prevQuadrant: 'Q2',
    currQuadrant: 'Q2'
  },
  {
    name: 'Runway ML',
    users: 4,
    avgDailyTime: 58,
    totalWeeklyTime: 1624,  // Small bubble
    type: 'shadow',
    movement: 'stable',
    prevQuadrant: 'Q2',
    currQuadrant: 'Q2'
  },

  // Q3 - Low Adoption / Low Engagement (Fewer users + Less avg daily time)
  {
    name: 'Bard',
    users: 5,
    avgDailyTime: 12,
    totalWeeklyTime: 420,  // Very small bubble
    type: 'shadow',
    movement: 'down',
    prevQuadrant: 'Q4',
    currQuadrant: 'Q3'
  },
  {
    name: 'Bing AI',
    users: 3,
    avgDailyTime: 15,
    totalWeeklyTime: 315,  // Very small bubble
    type: 'approved',
    movement: 'stable',
    prevQuadrant: 'Q3',
    currQuadrant: 'Q3'
  },
  {
    name: 'YouChat',
    users: 4,
    avgDailyTime: 10,
    totalWeeklyTime: 280,  // Very small bubble
    type: 'shadow',
    movement: 'stable',
    prevQuadrant: 'Q3',
    currQuadrant: 'Q3'
  },

  // Q4 - Broad but Shallow Usage (More users + Less avg daily time)
  {
    name: 'Notion AI',
    users: 22,
    avgDailyTime: 18,
    totalWeeklyTime: 2772,  // Medium bubble
    type: 'approved',
    movement: 'stable',
    prevQuadrant: 'Q4',
    currQuadrant: 'Q4'
  },
  {
    name: 'Grammarly AI',
    users: 30,
    avgDailyTime: 15,
    totalWeeklyTime: 3150,  // Medium bubble
    type: 'approved',
    movement: 'stable',
    prevQuadrant: 'Q4',
    currQuadrant: 'Q4'
  },
  {
    name: 'Perplexity',
    users: 18,
    avgDailyTime: 20,
    totalWeeklyTime: 2520,  // Medium bubble
    type: 'shadow',
    movement: 'down',
    prevQuadrant: 'Q1',
    currQuadrant: 'Q4'
  },
  {
    name: 'Copy.ai',
    users: 15,
    avgDailyTime: 16,
    totalWeeklyTime: 1680,  // Small-medium bubble
    type: 'approved',
    movement: 'up',
    prevQuadrant: 'Q3',
    currQuadrant: 'Q4'
  },
];

// Calculate P50 (median) for quadrant thresholds
const calculateMedian = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
};

const medianUsers = calculateMedian(appData.map(d => d.users));
const medianAvgDailyTime = calculateMedian(appData.map(d => d.avgDailyTime));

// Determine which quadrant an app is in
const getQuadrant = (users: number, avgDailyTime: number) => {
  if (users >= medianUsers && avgDailyTime >= medianAvgDailyTime) return 'Q1';
  if (users < medianUsers && avgDailyTime >= medianAvgDailyTime) return 'Q2';
  if (users < medianUsers && avgDailyTime < medianAvgDailyTime) return 'Q3';
  return 'Q4';
};

// Check if there's a primary risk signal
const hasPrimaryRiskSignal = () => {
  const shadowAppsInRiskQuadrants = appData.filter(app =>
    app.type === 'shadow' && (getQuadrant(app.users, app.avgDailyTime) === 'Q1' || getQuadrant(app.users, app.avgDailyTime) === 'Q2')
  );
  return shadowAppsInRiskQuadrants.length > 0 ? shadowAppsInRiskQuadrants : null;
};

const riskSignal = hasPrimaryRiskSignal();

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const quadrant = getQuadrant(data.users, data.avgDailyTime);
    const quadrantLabels: Record<string, string> = {
      'Q1': 'Broad and deep usage: many users rely on this application regularly.',
      'Q2': 'Concentrated usage: deep usage by a small number of users; potential dependency risk.',
      'Q3': 'Low adoption and low engagement: limited impact so far.',
      'Q4': 'Broad but shallow usage: many users have tried the tool, but usage is light.'
    };

    return (
      <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-3 max-w-xs">
        <p className="font-semibold text-gray-900">{data.name}</p>
        <p className="text-sm text-gray-600">Users: {data.users}</p>
        <p className="text-sm text-gray-600">Avg Daily Time: {data.avgDailyTime} mins</p>
        <p className="text-sm text-gray-600">Total Weekly Time: {data.totalWeeklyTime.toLocaleString()} mins</p>
        <p className="text-sm mt-1">
          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
            data.type === 'approved' ? 'text-white' : 'text-white'
          }`} style={{ backgroundColor: data.type === 'approved' ? '#7BC67E' : '#FF6B6B' }}>
            {data.type === 'approved' ? 'APPROVED' : 'SHADOW'}
          </span>
        </p>
        <div className="mt-2 pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-700">
            <strong>{quadrant}:</strong> {quadrantLabels[quadrant]}
          </p>
          {data.prevQuadrant && (
            <p className="text-xs text-gray-600 mt-1">
              Movement: {data.prevQuadrant} → {data.currQuadrant} (WoW)
            </p>
          )}
        </div>
      </div>
    );
  }
  return null;
};

// Custom shape for bubbles with labels and movement indicators
const CustomBubble = (props: any) => {
  const { cx, cy, payload, fill } = props;
  const radius = Math.sqrt(payload.totalWeeklyTime) / 5; // Scale bubble size

  // Movement indicator symbol
  const movementSymbol = payload.movement === 'up' ? '↑' : payload.movement === 'down' ? '↓' : '↔';
  const movementColor = payload.movement === 'up' ? '#10b981' : payload.movement === 'down' ? '#ef4444' : '#6b7280';

  return (
    <g>
      <circle cx={cx} cy={cy} r={radius} fill={fill} fillOpacity={0.7} stroke={fill} strokeWidth={2} />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        dominantBaseline="middle"
        className="text-xs font-semibold"
        fill="#000"
      >
        {payload.name.split(' ')[0]}
      </text>
      {/* Movement indicator */}
      <text
        x={cx + radius - 8}
        y={cy - radius + 8}
        textAnchor="middle"
        dominantBaseline="middle"
        className="text-sm font-bold"
        fill={movementColor}
      >
        {movementSymbol}
      </text>
    </g>
  );
};

export function ApplicationBubbleChart({ periodLabel = 'Weekly' }: { periodLabel?: string }) {
  // Determine risk badge color
  const getRiskBadgeColor = () => {
    if (!riskSignal) return '';
    const hasQ1Shadow = riskSignal.some(app => getQuadrant(app.users, app.avgDailyTime) === 'Q1');
    const hasQ2Shadow = riskSignal.some(app => getQuadrant(app.users, app.avgDailyTime) === 'Q2');

    if (hasQ2Shadow) return 'bg-red-100 text-red-700 border-red-300';
    if (hasQ1Shadow) return 'bg-amber-100 text-amber-700 border-amber-300';
    return '';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Application Usage Bubble Chart</h3>
            <p className="text-sm text-gray-500 mt-1">
              {periodLabel} view. Applications are positioned by adoption breadth (number of users) and usage depth (average daily time per user). Quadrants indicate whether usage is broad, deep, shallow, or concentrated.
            </p>
          </div>
          {riskSignal && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${getRiskBadgeColor()}`}>
              <AlertTriangle className="h-4 w-4" />
              <div>
                <p className="text-xs font-semibold">Primary Risk Signal</p>
                <p className="text-xs">Shadow AI in high-usage quadrants</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={550}>
          <ScatterChart
            margin={{ top: 20, right: 80, bottom: 60, left: 60 }}
          >
          <defs>
            {/* Background shading for quadrants */}
            <pattern id="q1Pattern" patternUnits="userSpaceOnUse" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#e0f2fe" opacity="0.1"/>
            </pattern>
            <pattern id="q2Pattern" patternUnits="userSpaceOnUse" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fef3c7" opacity="0.1"/>
            </pattern>
            <pattern id="q3Pattern" patternUnits="userSpaceOnUse" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#f3f4f6" opacity="0.2"/>
            </pattern>
            <pattern id="q4Pattern" patternUnits="userSpaceOnUse" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#dbeafe" opacity="0.1"/>
            </pattern>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey="users"
            name="Number of Users"
            label={{ value: 'Number of Users Using the App', position: 'bottom', offset: 40 }}
            stroke="#6b7280"
            domain={[0, 35]}
          />
          <YAxis
            type="number"
            dataKey="avgDailyTime"
            name="Avg Daily Time"
            label={{ value: 'Avg Daily Time per Active User (mins)', angle: -90, position: 'insideLeft', dx: -32, dy: 110 }}
            stroke="#6b7280"
            domain={[0, 70]}
          />
          <ZAxis type="number" dataKey="totalWeeklyTime" range={[100, 4000]} />

          {/* Quadrant Lines */}
          <ReferenceLine x={medianUsers} stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" label={{ value: "← Fewer Users | More Users →", position: "top", fill: "#6b7280", fontSize: 11 }} />
          <ReferenceLine y={medianAvgDailyTime} stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" label={{ value: "Lower Depth | Higher Depth", position: "right", fill: "#6b7280", fontSize: 11, angle: -90, dx: 8 }} />

          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            formatter={(value) => {
              if (value === 'approved') return 'Approved Apps';
              if (value === 'shadow') return 'Shadow Apps';
              return value;
            }}
          />

          {/* Approved Apps - Easter Green */}
          <Scatter
            name="approved"
            data={appData.filter(d => d.type === 'approved')}
            fill="#7BC67E"
            shape={<CustomBubble />}
          />

          {/* Shadow Apps - Easter Red */}
          <Scatter
            name="shadow"
            data={appData.filter(d => d.type === 'shadow')}
            fill="#FF6B6B"
            shape={<CustomBubble />}
          />
        </ScatterChart>
      </ResponsiveContainer>

        {/* Quadrant Labels Overlay */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {/* Q1 - Top Right */}
          <div className="absolute top-[15%] right-[15%] text-center">
            <div className="text-sm font-bold text-blue-600 opacity-40">Q1</div>
            <div className="text-xs text-gray-500 opacity-40">Broad & Deep</div>
          </div>
          {/* Q2 - Top Left */}
          <div className="absolute top-[15%] left-[15%] text-center">
            <div className="text-sm font-bold text-orange-600 opacity-40">Q2</div>
            <div className="text-xs text-gray-500 opacity-40">Concentrated</div>
          </div>
          {/* Q3 - Bottom Left */}
          <div className="absolute bottom-[20%] left-[15%] text-center">
            <div className="text-sm font-bold text-gray-600 opacity-40">Q3</div>
            <div className="text-xs text-gray-500 opacity-40">Low Engagement</div>
          </div>
          {/* Q4 - Bottom Right */}
          <div className="absolute bottom-[20%] right-[15%] text-center">
            <div className="text-sm font-bold text-green-600 opacity-40">Q4</div>
            <div className="text-xs text-gray-500 opacity-40">Broad & Shallow</div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Bubble Size</h4>
          <p className="text-sm text-blue-800">
            Bubble size represents <strong>total weekly AI time by the whole team</strong>. Larger bubbles indicate higher overall team usage on that application.
          </p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <h4 className="text-sm font-semibold text-purple-900 mb-2">Movement Indicators</h4>
          <p className="text-sm text-purple-800">
            <strong>↑</strong> = Moving to higher usage quadrant<br />
            <strong>↓</strong> = Moving to lower usage quadrant<br />
            <strong>↔</strong> = Stable in current quadrant
          </p>
        </div>
        {riskSignal && (
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h4 className="text-sm font-semibold text-amber-900 mb-2">Risk Signal Helper</h4>
            <p className="text-sm text-amber-800">
              One or more unapproved AI applications are being used deeply in daily work. This may indicate governance or dependency risk worth attention.
            </p>
          </div>
        )}
      </div>

      {/* Quadrant Guide */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Quadrant Interpretation Guide</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="flex items-start gap-2">
              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-bold">Q1</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Broad & Deep Usage</p>
                <p className="text-xs text-gray-600 mt-1">Many users + High depth. Tool is embedded in daily workflows.</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="flex items-start gap-2">
              <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700 text-xs font-bold">Q2</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Concentrated / Power Usage</p>
                <p className="text-xs text-gray-600 mt-1">Few users + High depth. Potential dependency risk.</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="flex items-start gap-2">
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-bold">Q3</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Low Adoption / Low Engagement</p>
                <p className="text-xs text-gray-600 mt-1">Few users + Low depth. Limited impact so far.</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="flex items-start gap-2">
              <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-bold">Q4</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Broad but Shallow Usage</p>
                <p className="text-xs text-gray-600 mt-1">Many users + Low depth. Experimentation phase.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* App Summary Table */}
      <div className="mt-6 overflow-x-auto">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Application Summary</h4>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Application</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Users</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Avg Daily (mins)</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Total Weekly (mins)</th>
              <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Quadrant</th>
              <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Movement</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {appData.map((app) => {
              const quadrant = getQuadrant(app.users, app.avgDailyTime);
              const movementSymbol = app.movement === 'up' ? '↑' : app.movement === 'down' ? '↓' : '↔';
              const movementColor = app.movement === 'up' ? 'text-green-600' : app.movement === 'down' ? 'text-red-600' : 'text-gray-600';

              return (
                <tr key={app.name} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">{app.name}</td>
                  <td className="px-4 py-2 text-sm">
                    <span className="px-2 py-0.5 rounded text-xs font-medium text-white" style={{ backgroundColor: app.type === 'approved' ? '#7BC67E' : '#FF6B6B' }}>
                      {app.type === 'approved' ? 'APPROVED' : 'SHADOW'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900 text-right">{app.users}</td>
                  <td className="px-4 py-2 text-sm text-gray-900 text-right">{app.avgDailyTime}</td>
                  <td className="px-4 py-2 text-sm text-gray-900 text-right">{app.totalWeeklyTime.toLocaleString()}</td>
                  <td className="px-4 py-2 text-sm text-gray-900 text-center">
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                      {quadrant}
                    </span>
                  </td>
                  <td className={`px-4 py-2 text-sm text-center font-semibold ${movementColor}`}>
                    {movementSymbol} <span className="text-xs text-gray-500">({app.prevQuadrant}→{app.currQuadrant})</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
