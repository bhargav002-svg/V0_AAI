import { useEffect, useMemo, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from './ui/tooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type UserLevel = 'CEO' | 'Super Org Leader' | 'Org Leader' | 'Team Manager';
type RowLevel = 'Super Org' | 'Org' | 'Team' | 'Individual';
type AppGroup = 'approved' | 'shadow';

type Application = {
  id: string;
  label: string;
  shortLabel: string;
  group: AppGroup;
};

type OrgNode = {
  id: string;
  label: string;
  level: RowLevel | 'Company';
  parentId?: string;
};

type HeatmapMetric = {
  avgDailyMinutes: number | null;
  activeDays: number;
  totalWeeklyMinutes: number;
};

const applications: Application[] = [
  { id: 'github-copilot', label: 'GitHub Copilot', shortLabel: 'GitHub', group: 'approved' },
  { id: 'chatgpt-enterprise', label: 'ChatGPT Enterprise', shortLabel: 'ChatGPT', group: 'approved' },
  { id: 'microsoft-365-ai', label: 'Microsoft 365 AI', shortLabel: 'Microsoft', group: 'approved' },
  { id: 'notion-ai', label: 'Notion AI', shortLabel: 'Notion', group: 'approved' },
  { id: 'claude-ai', label: 'Claude.ai', shortLabel: 'Claude.ai', group: 'shadow' },
  { id: 'perplexity', label: 'Perplexity', shortLabel: 'Perplexity', group: 'shadow' },
  { id: 'gemini', label: 'Gemini', shortLabel: 'Gemini', group: 'shadow' },
  { id: 'midjourney', label: 'Midjourney', shortLabel: 'Midjourney', group: 'shadow' },
];

const approvedApps = applications.filter((app) => app.group === 'approved');
const shadowApps = applications.filter((app) => app.group === 'shadow');

const orgNodes: OrgNode[] = [
  { id: 'company', label: 'Acme Global', level: 'Company' },
  { id: 'so-product', label: 'Product & Engineering', level: 'Super Org', parentId: 'company' },
  { id: 'so-business', label: 'Business Operations', level: 'Super Org', parentId: 'company' },
  { id: 'org-platform', label: 'Platform Org', level: 'Org', parentId: 'so-product' },
  { id: 'org-experience', label: 'Experience Org', level: 'Org', parentId: 'so-product' },
  { id: 'org-revops', label: 'Revenue Operations', level: 'Org', parentId: 'so-business' },
  { id: 'org-people', label: 'People Operations', level: 'Org', parentId: 'so-business' },
  { id: 'team-ai-platform', label: 'AI Platform Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-data-systems', label: 'Data Systems Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-backend-core', label: 'Backend Core Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-devex-automation', label: 'DevEx Automation Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-frontend-platform', label: 'Frontend Platform Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-security-engineering', label: 'Security Engineering Team', level: 'Team', parentId: 'org-platform' },
  { id: 'team-design-systems', label: 'Design Systems Team', level: 'Team', parentId: 'org-experience' },
  { id: 'team-customer-journeys', label: 'Customer Journeys Team', level: 'Team', parentId: 'org-experience' },
  { id: 'team-sales-ops', label: 'Sales Ops Team', level: 'Team', parentId: 'org-revops' },
  { id: 'team-hr-ops', label: 'HR Ops Team', level: 'Team', parentId: 'org-people' },
  { id: 'ind-sarah', label: 'Sarah Chen', level: 'Individual', parentId: 'team-ai-platform' },
  { id: 'ind-david', label: 'David Kim', level: 'Individual', parentId: 'team-ai-platform' },
  { id: 'ind-marcus', label: 'Marcus Johnson', level: 'Individual', parentId: 'team-data-systems' },
  { id: 'ind-priya', label: 'Priya Patel', level: 'Individual', parentId: 'team-data-systems' },
  { id: 'ind-lina', label: 'Lina Park', level: 'Individual', parentId: 'team-backend-core' },
  { id: 'ind-noah', label: 'Noah Gupta', level: 'Individual', parentId: 'team-backend-core' },
  { id: 'ind-owen', label: 'Owen Clarke', level: 'Individual', parentId: 'team-devex-automation' },
  { id: 'ind-mei', label: 'Mei Nakamura', level: 'Individual', parentId: 'team-devex-automation' },
  { id: 'ind-zara', label: 'Zara Khan', level: 'Individual', parentId: 'team-frontend-platform' },
  { id: 'ind-victor', label: 'Victor Alvarez', level: 'Individual', parentId: 'team-frontend-platform' },
  { id: 'ind-iris', label: 'Iris Coleman', level: 'Individual', parentId: 'team-security-engineering' },
  { id: 'ind-ethan', label: 'Ethan Brooks', level: 'Individual', parentId: 'team-security-engineering' },
  { id: 'ind-elena', label: 'Elena Rodriguez', level: 'Individual', parentId: 'team-design-systems' },
  { id: 'ind-emma', label: 'Emma Brown', level: 'Individual', parentId: 'team-design-systems' },
  { id: 'ind-james', label: 'James Wilson', level: 'Individual', parentId: 'team-customer-journeys' },
  { id: 'ind-aisha', label: 'Aisha Mohammed', level: 'Individual', parentId: 'team-customer-journeys' },
  { id: 'ind-carlos', label: 'Carlos Garcia', level: 'Individual', parentId: 'team-sales-ops' },
  { id: 'ind-yuki', label: 'Yuki Tanaka', level: 'Individual', parentId: 'team-sales-ops' },
  { id: 'ind-sofia', label: 'Sofia Anderson', level: 'Individual', parentId: 'team-hr-ops' },
  { id: 'ind-ahmed', label: 'Ahmed Hassan', level: 'Individual', parentId: 'team-hr-ops' },
];

const metrics: Record<string, Record<string, HeatmapMetric>> = {
  'ind-sarah': {
    'github-copilot': { avgDailyMinutes: 44, activeDays: 5, totalWeeklyMinutes: 220 },
    'chatgpt-enterprise': { avgDailyMinutes: 52, activeDays: 5, totalWeeklyMinutes: 260 },
    'microsoft-365-ai': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'notion-ai': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'claude-ai': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'perplexity': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'gemini': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-david': {
    'github-copilot': { avgDailyMinutes: 38, activeDays: 5, totalWeeklyMinutes: 190 },
    'chatgpt-enterprise': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'microsoft-365-ai': { avgDailyMinutes: 24, activeDays: 4, totalWeeklyMinutes: 96 },
    'notion-ai': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'claude-ai': { avgDailyMinutes: 9, activeDays: 1, totalWeeklyMinutes: 9 },
    'perplexity': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'gemini': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-marcus': {
    'github-copilot': { avgDailyMinutes: 26, activeDays: 4, totalWeeklyMinutes: 104 },
    'chatgpt-enterprise': { avgDailyMinutes: 30, activeDays: 4, totalWeeklyMinutes: 120 },
    'microsoft-365-ai': { avgDailyMinutes: 42, activeDays: 5, totalWeeklyMinutes: 210 },
    'notion-ai': { avgDailyMinutes: 10, activeDays: 3, totalWeeklyMinutes: 30 },
    'claude-ai': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'perplexity': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'gemini': { avgDailyMinutes: 8, activeDays: 1, totalWeeklyMinutes: 8 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-priya': {
    'github-copilot': { avgDailyMinutes: 34, activeDays: 4, totalWeeklyMinutes: 136 },
    'chatgpt-enterprise': { avgDailyMinutes: 48, activeDays: 5, totalWeeklyMinutes: 240 },
    'microsoft-365-ai': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'notion-ai': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'claude-ai': { avgDailyMinutes: 11, activeDays: 1, totalWeeklyMinutes: 11 },
    'perplexity': { avgDailyMinutes: 14, activeDays: 3, totalWeeklyMinutes: 42 },
    'gemini': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-lina': {
    'github-copilot': { avgDailyMinutes: 54, activeDays: 5, totalWeeklyMinutes: 270 },
    'chatgpt-enterprise': { avgDailyMinutes: 44, activeDays: 5, totalWeeklyMinutes: 220 },
    'microsoft-365-ai': { avgDailyMinutes: 26, activeDays: 4, totalWeeklyMinutes: 104 },
    'notion-ai': { avgDailyMinutes: 10, activeDays: 2, totalWeeklyMinutes: 20 },
    'claude-ai': { avgDailyMinutes: 12, activeDays: 1, totalWeeklyMinutes: 12 },
    'perplexity': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'gemini': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-noah': {
    'github-copilot': { avgDailyMinutes: 48, activeDays: 5, totalWeeklyMinutes: 240 },
    'chatgpt-enterprise': { avgDailyMinutes: 36, activeDays: 4, totalWeeklyMinutes: 144 },
    'microsoft-365-ai': { avgDailyMinutes: 24, activeDays: 4, totalWeeklyMinutes: 96 },
    'notion-ai': { avgDailyMinutes: 8, activeDays: 1, totalWeeklyMinutes: 8 },
    'claude-ai': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'perplexity': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'gemini': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-owen': {
    'github-copilot': { avgDailyMinutes: 40, activeDays: 5, totalWeeklyMinutes: 200 },
    'chatgpt-enterprise': { avgDailyMinutes: 50, activeDays: 5, totalWeeklyMinutes: 250 },
    'microsoft-365-ai': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'notion-ai': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'claude-ai': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'perplexity': { avgDailyMinutes: 24, activeDays: 3, totalWeeklyMinutes: 72 },
    'gemini': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-mei': {
    'github-copilot': { avgDailyMinutes: 34, activeDays: 4, totalWeeklyMinutes: 136 },
    'chatgpt-enterprise': { avgDailyMinutes: 42, activeDays: 5, totalWeeklyMinutes: 210 },
    'microsoft-365-ai': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'notion-ai': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'claude-ai': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'perplexity': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'gemini': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-zara': {
    'github-copilot': { avgDailyMinutes: 32, activeDays: 4, totalWeeklyMinutes: 128 },
    'chatgpt-enterprise': { avgDailyMinutes: 38, activeDays: 4, totalWeeklyMinutes: 152 },
    'microsoft-365-ai': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'notion-ai': { avgDailyMinutes: 24, activeDays: 4, totalWeeklyMinutes: 96 },
    'claude-ai': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'perplexity': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'gemini': { avgDailyMinutes: 22, activeDays: 3, totalWeeklyMinutes: 66 },
    'midjourney': { avgDailyMinutes: 12, activeDays: 1, totalWeeklyMinutes: 12 },
  },
  'ind-victor': {
    'github-copilot': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'chatgpt-enterprise': { avgDailyMinutes: 34, activeDays: 4, totalWeeklyMinutes: 136 },
    'microsoft-365-ai': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'notion-ai': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'claude-ai': { avgDailyMinutes: 12, activeDays: 1, totalWeeklyMinutes: 12 },
    'perplexity': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'gemini': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'midjourney': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
  },
  'ind-iris': {
    'github-copilot': { avgDailyMinutes: 24, activeDays: 3, totalWeeklyMinutes: 72 },
    'chatgpt-enterprise': { avgDailyMinutes: 30, activeDays: 4, totalWeeklyMinutes: 120 },
    'microsoft-365-ai': { avgDailyMinutes: 36, activeDays: 4, totalWeeklyMinutes: 144 },
    'notion-ai': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'claude-ai': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
    'perplexity': { avgDailyMinutes: 22, activeDays: 2, totalWeeklyMinutes: 44 },
    'gemini': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-ethan': {
    'github-copilot': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'chatgpt-enterprise': { avgDailyMinutes: 28, activeDays: 3, totalWeeklyMinutes: 84 },
    'microsoft-365-ai': { avgDailyMinutes: 32, activeDays: 4, totalWeeklyMinutes: 128 },
    'notion-ai': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'claude-ai': { avgDailyMinutes: 8, activeDays: 1, totalWeeklyMinutes: 8 },
    'perplexity': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'gemini': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-elena': {
    'github-copilot': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'chatgpt-enterprise': { avgDailyMinutes: 26, activeDays: 4, totalWeeklyMinutes: 104 },
    'microsoft-365-ai': { avgDailyMinutes: 18, activeDays: 4, totalWeeklyMinutes: 72 },
    'notion-ai': { avgDailyMinutes: 32, activeDays: 4, totalWeeklyMinutes: 128 },
    'claude-ai': { avgDailyMinutes: 20, activeDays: 2, totalWeeklyMinutes: 40 },
    'perplexity': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'gemini': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'midjourney': { avgDailyMinutes: 34, activeDays: 2, totalWeeklyMinutes: 68 },
  },
  'ind-emma': {
    'github-copilot': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'chatgpt-enterprise': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'microsoft-365-ai': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'notion-ai': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'claude-ai': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
    'perplexity': { avgDailyMinutes: 12, activeDays: 1, totalWeeklyMinutes: 12 },
    'gemini': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'midjourney': { avgDailyMinutes: 24, activeDays: 2, totalWeeklyMinutes: 48 },
  },
  'ind-james': {
    'github-copilot': { avgDailyMinutes: 8, activeDays: 2, totalWeeklyMinutes: 16 },
    'chatgpt-enterprise': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'microsoft-365-ai': { avgDailyMinutes: 14, activeDays: 3, totalWeeklyMinutes: 42 },
    'notion-ai': { avgDailyMinutes: 24, activeDays: 4, totalWeeklyMinutes: 96 },
    'claude-ai': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'perplexity': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'gemini': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-aisha': {
    'github-copilot': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'chatgpt-enterprise': { avgDailyMinutes: 24, activeDays: 4, totalWeeklyMinutes: 96 },
    'microsoft-365-ai': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'notion-ai': { avgDailyMinutes: 30, activeDays: 4, totalWeeklyMinutes: 120 },
    'claude-ai': { avgDailyMinutes: 14, activeDays: 2, totalWeeklyMinutes: 28 },
    'perplexity': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'gemini': { avgDailyMinutes: 14, activeDays: 1, totalWeeklyMinutes: 14 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-carlos': {
    'github-copilot': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'chatgpt-enterprise': { avgDailyMinutes: 36, activeDays: 4, totalWeeklyMinutes: 144 },
    'microsoft-365-ai': { avgDailyMinutes: 30, activeDays: 4, totalWeeklyMinutes: 120 },
    'notion-ai': { avgDailyMinutes: 10, activeDays: 2, totalWeeklyMinutes: 20 },
    'claude-ai': { avgDailyMinutes: 22, activeDays: 3, totalWeeklyMinutes: 66 },
    'perplexity': { avgDailyMinutes: 26, activeDays: 4, totalWeeklyMinutes: 104 },
    'gemini': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-yuki': {
    'github-copilot': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'chatgpt-enterprise': { avgDailyMinutes: 28, activeDays: 3, totalWeeklyMinutes: 84 },
    'microsoft-365-ai': { avgDailyMinutes: 34, activeDays: 4, totalWeeklyMinutes: 136 },
    'notion-ai': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'claude-ai': { avgDailyMinutes: 18, activeDays: 2, totalWeeklyMinutes: 36 },
    'perplexity': { avgDailyMinutes: 30, activeDays: 4, totalWeeklyMinutes: 120 },
    'gemini': { avgDailyMinutes: 22, activeDays: 3, totalWeeklyMinutes: 66 },
    'midjourney': { avgDailyMinutes: 14, activeDays: 1, totalWeeklyMinutes: 14 },
  },
  'ind-sofia': {
    'github-copilot': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'chatgpt-enterprise': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'microsoft-365-ai': { avgDailyMinutes: 40, activeDays: 4, totalWeeklyMinutes: 160 },
    'notion-ai': { avgDailyMinutes: 20, activeDays: 3, totalWeeklyMinutes: 60 },
    'claude-ai': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'perplexity': { avgDailyMinutes: 8, activeDays: 1, totalWeeklyMinutes: 8 },
    'gemini': { avgDailyMinutes: 10, activeDays: 1, totalWeeklyMinutes: 10 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
  'ind-ahmed': {
    'github-copilot': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'chatgpt-enterprise': { avgDailyMinutes: 16, activeDays: 2, totalWeeklyMinutes: 32 },
    'microsoft-365-ai': { avgDailyMinutes: 28, activeDays: 4, totalWeeklyMinutes: 112 },
    'notion-ai': { avgDailyMinutes: 18, activeDays: 3, totalWeeklyMinutes: 54 },
    'claude-ai': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
    'perplexity': { avgDailyMinutes: 12, activeDays: 2, totalWeeklyMinutes: 24 },
    'gemini': { avgDailyMinutes: 8, activeDays: 1, totalWeeklyMinutes: 8 },
    'midjourney': { avgDailyMinutes: null, activeDays: 0, totalWeeklyMinutes: 0 },
  },
};

const loggedInUser = {
  level: 'Org Leader' as UserLevel,
  nodeId: 'org-platform',
};

const roleRowLevels: Record<UserLevel, RowLevel[]> = {
  CEO: ['Super Org', 'Org', 'Team', 'Individual'],
  'Super Org Leader': ['Org', 'Team', 'Individual'],
  'Org Leader': ['Team', 'Individual'],
  'Team Manager': ['Individual'],
};

const defaultRowLevelByRole: Record<UserLevel, RowLevel> = {
  CEO: 'Super Org',
  'Super Org Leader': 'Org',
  'Org Leader': 'Team',
  'Team Manager': 'Individual',
};

const parentFilterLabelByRowLevel: Record<RowLevel, string> = {
  'Super Org': 'Company',
  Org: 'Super Org',
  Team: 'Org',
  Individual: 'Team',
};

const parentLevelByRowLevel: Record<RowLevel, RowLevel | 'Company'> = {
  'Super Org': 'Company',
  Org: 'Super Org',
  Team: 'Org',
  Individual: 'Team',
};

const nodeMap = new Map(orgNodes.map((node) => [node.id, node]));

function getChildren(parentId: string, level: RowLevel | 'Company') {
  return orgNodes.filter((node) => node.parentId === parentId && node.level === level);
}

function getDescendantIndividuals(nodeId: string): string[] {
  const node = nodeMap.get(nodeId);
  if (!node) return [];
  if (node.level === 'Individual') return [node.id];

  return orgNodes
    .filter((child) => child.parentId === node.id)
    .flatMap((child) => getDescendantIndividuals(child.id));
}

function aggregateMetric(entityId: string, appId: string): HeatmapMetric {
  const individualIds = getDescendantIndividuals(entityId);
  const samples = individualIds
    .map((individualId) => metrics[individualId]?.[appId])
    .filter((metric): metric is HeatmapMetric => Boolean(metric));

  const activeSamples = samples.filter((metric) => metric.activeDays > 0 && metric.avgDailyMinutes !== null);
  const totalWeeklyMinutes = samples.reduce((sum, metric) => sum + metric.totalWeeklyMinutes, 0);
  const activeDays = activeSamples.reduce((sum, metric) => sum + metric.activeDays, 0);

  if (activeSamples.length === 0) {
    return {
      avgDailyMinutes: null,
      activeDays: 0,
      totalWeeklyMinutes,
    };
  }

  const weightedMinutes = activeSamples.reduce(
    (sum, metric) => sum + (metric.avgDailyMinutes ?? 0) * metric.activeDays,
    0
  );

  return {
    avgDailyMinutes: Math.round(weightedMinutes / activeDays),
    activeDays,
    totalWeeklyMinutes,
  };
}

function getRowTotal(entityId: string) {
  return applications.reduce((sum, app) => sum + aggregateMetric(entityId, app.id).totalWeeklyMinutes, 0);
}

function getHeatTone(value: number | null, group: AppGroup) {
  if (value === null) return 'bg-gray-50';

  if (group === 'shadow') {
    if (value < 12) return 'bg-red-50';
    if (value < 20) return 'bg-red-100';
    if (value < 30) return 'bg-red-200';
    if (value < 45) return 'bg-red-300';
    return 'bg-red-500';
  }

  if (value < 12) return 'bg-slate-100';
  if (value < 20) return 'bg-blue-100';
  if (value < 30) return 'bg-blue-200';
  if (value < 45) return 'bg-blue-400';
  return 'bg-blue-600';
}

function getTextTone(value: number | null) {
  if (value === null) return 'text-gray-400';
  if (value < 45) return 'text-gray-900';
  return 'text-white';
}

function formatLevel(level: RowLevel) {
  return level === 'Individual' ? 'individuals' : `${level.toLowerCase()}s`;
}

export function UserAppHeatmap({
  periodLabel = 'Weekly',
  periodDays = 7,
}: {
  periodLabel?: string;
  periodDays?: number;
}) {
  const allowedRowLevels = roleRowLevels[loggedInUser.level];
  const [rowLevel, setRowLevel] = useState<RowLevel>(defaultRowLevelByRole[loggedInUser.level]);
  const [parentFilter, setParentFilter] = useState<string>('all');

  useEffect(() => {
    setParentFilter('all');
  }, [rowLevel]);

  const availableRows = useMemo(() => {
    const parentLevel = parentLevelByRowLevel[rowLevel];

    if (rowLevel === 'Super Org') {
      return getChildren('company', 'Super Org');
    }

    if (parentLevel === 'Org' && loggedInUser.level === 'Org Leader') {
      const directTeams = getChildren(loggedInUser.nodeId, 'Team');
      if (rowLevel === 'Team') return directTeams;
      return directTeams.flatMap((team) => getChildren(team.id, 'Individual'));
    }

    return orgNodes.filter((node) => node.level === rowLevel);
  }, [rowLevel]);

  const parentFilterOptions = useMemo(() => {
    const parentIds = new Set(
      availableRows
        .map((row) => row.parentId)
        .filter((id): id is string => Boolean(id))
    );

    return Array.from(parentIds)
      .map((id) => nodeMap.get(id))
      .filter((node): node is OrgNode => Boolean(node))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [availableRows]);

  const visibleRows = useMemo(() => {
    const filteredRows = parentFilter === 'all'
      ? availableRows
      : availableRows.filter((row) => row.parentId === parentFilter);

    return [...filteredRows].sort((a, b) => getRowTotal(b.id) - getRowTotal(a.id));
  }, [availableRows, parentFilter]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">User x Application Heatmap</h3>
          <p className="text-sm text-gray-500 mt-1">
            {periodLabel} view. Average daily AI time on days the app was used in the last {periodDays} days
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Showing {formatLevel(rowLevel)} reporting to you
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[420px]">
          <div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">Row Level</div>
            <Select value={rowLevel} onValueChange={(value) => setRowLevel(value as RowLevel)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {allowedRowLevels.map((level) => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {parentFilterLabelByRowLevel[rowLevel]}
            </div>
            <Select value={parentFilter} onValueChange={setParentFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {parentFilterOptions.map((option) => (
                  <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex">
            <div className="sticky left-0 z-10 flex-shrink-0 bg-white">
              <div className="flex h-10 items-center border-b-2 border-gray-200 px-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                {rowLevel}
              </div>
              <div className="flex h-12 items-center border-b border-gray-200 px-3 text-xs font-medium text-gray-500">
                Total AI time
              </div>
              {visibleRows.map((row) => (
                <div
                  key={row.id}
                  className="flex h-12 w-52 items-center justify-between gap-3 border-b border-gray-200 bg-white px-3"
                >
                  <span className="text-sm font-medium text-gray-700">{row.label}</span>
                  <span className="text-xs font-semibold text-gray-500">
                    {getRowTotal(row.id)}m
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col">
              <div className="h-10 border-b-2 border-green-300 bg-green-50 px-3 flex items-center">
                <span className="text-xs font-semibold uppercase text-green-800">Approved Apps</span>
              </div>
              <div className="flex">
                {approvedApps.map((app) => (
                  <div key={app.id} className="flex flex-col">
                    <div className="w-24 h-12 border-b border-r border-gray-200 px-2 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-700 text-center leading-tight">
                        {app.shortLabel}
                      </span>
                    </div>
                    {visibleRows.map((row) => {
                      const metric = aggregateMetric(row.id, app.id);

                      return (
                        <Tooltip key={`${row.id}-${app.id}`}>
                          <TooltipTrigger asChild>
                            <div
                              className={`w-24 h-12 border-b border-r border-gray-200 flex items-center justify-center text-xs font-semibold cursor-default ${getHeatTone(metric.avgDailyMinutes, app.group)} ${getTextTone(metric.avgDailyMinutes)}`}
                            >
                              {metric.avgDailyMinutes === null ? '-' : `${metric.avgDailyMinutes}m`}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent sideOffset={8} className="max-w-xs">
                            <p className="font-semibold">{row.label} x {app.label}</p>
                            <p className="mt-1">Avg daily AI time: {metric.avgDailyMinutes === null ? 'No usage' : `${metric.avgDailyMinutes} mins`}</p>
                            <p>Active days: {metric.activeDays}</p>
                            <p>Total weekly AI time: {metric.totalWeeklyMinutes} mins</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="h-10 border-b-2 border-red-300 bg-red-50 px-3 flex items-center">
                <span className="text-xs font-semibold uppercase text-red-800">Shadow Apps</span>
              </div>
              <div className="flex">
                {shadowApps.map((app) => (
                  <div key={app.id} className="flex flex-col">
                    <div className="w-24 h-12 border-b border-r border-gray-200 px-2 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-700 text-center leading-tight">
                        {app.shortLabel}
                      </span>
                    </div>
                    {visibleRows.map((row) => {
                      const metric = aggregateMetric(row.id, app.id);

                      return (
                        <Tooltip key={`${row.id}-${app.id}`}>
                          <TooltipTrigger asChild>
                            <div
                              className={`w-24 h-12 border-b border-r border-gray-200 flex items-center justify-center text-xs font-semibold cursor-default ${getHeatTone(metric.avgDailyMinutes, app.group)} ${getTextTone(metric.avgDailyMinutes)}`}
                            >
                              {metric.avgDailyMinutes === null ? '-' : `${metric.avgDailyMinutes}m`}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent sideOffset={8} className="max-w-xs">
                            <p className="font-semibold">{row.label} x {app.label}</p>
                            <p className="mt-1">Avg daily AI time: {metric.avgDailyMinutes === null ? 'No usage' : `${metric.avgDailyMinutes} mins`}</p>
                            <p>Active days: {metric.activeDays}</p>
                            <p>Total weekly AI time: {metric.totalWeeklyMinutes} mins</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
        <span className="font-medium text-gray-700">Intensity scale</span>
        <span className="text-xs font-semibold uppercase tracking-wide text-green-700">Approved</span>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-gray-50"></div>
          <span className="text-xs text-gray-600">None</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-slate-100"></div>
          <span className="text-xs text-gray-600">&lt;12m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-blue-100"></div>
          <span className="text-xs text-gray-600">12-19m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-blue-200"></div>
          <span className="text-xs text-gray-600">20-29m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-blue-400"></div>
          <span className="text-xs text-gray-600">30-44m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-gray-200 bg-blue-600"></div>
          <span className="text-xs text-gray-600">45m+</span>
        </div>
        <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-red-700">Shadow</span>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-red-100 bg-red-50"></div>
          <span className="text-xs text-gray-600">&lt;12m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-red-100 bg-red-100"></div>
          <span className="text-xs text-gray-600">12-19m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-red-200 bg-red-200"></div>
          <span className="text-xs text-gray-600">20-29m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-red-300 bg-red-300"></div>
          <span className="text-xs text-gray-600">30-44m</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-5 w-5 border border-red-400 bg-red-500"></div>
          <span className="text-xs text-gray-600">45m+</span>
        </div>
      </div>
    </div>
  );
}
