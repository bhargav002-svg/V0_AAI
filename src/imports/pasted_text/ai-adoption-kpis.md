PART 1: Executive Snapshot (Row 1 & Row 2)

 Row 1 — Headline KPIs (3 Tiles)
Purpose: Answer “What is the state of AI adoption in my team?”
These are the only KPIs that get prominence, RAG, and deltas.
Row 1 (Left → Right)
Tile 1: AI Coverage Rate
Primary:
•	% of team using AI (RAG‑colored)
Secondary (context):
•	(X of Y users)
Tertiary (trend):
•	Δ vs previous period (WoW / MoM)
✅ Locked format:
1     AI Coverage Rate
2     62%        [RAG]
3     (31 of 50 users)
4     ▲ +6% vs last week

Tool tip : Definition / Calculation / Benefit (Same for other 2- Level 1 KPI)
Tile 2: AI Time as % of Active Work Time
Primary:
•	% (RAG‑colored, band‑based)
Secondary:
•	None (no absolute numbers)
Tertiary:
•	Δ vs previous period
✅ Locked format:
1     AI Time % of Work Time
2     18%        [RAG]
3     ▲ +2% vs last week

Tile 3: Shadow AI Coverage
Primary:
•	% of users using shadow AI (RAG, inverted)
Secondary:
•	(X of Y users)
Tertiary:
•	Δ vs previous period
✅ Locked format:
1     Shadow AI Coverage
2     14%        [RAG]
3     (7 of 50 users)
4     ▼ -3% vs last week

✅ Row 1 rules :
•	Big Number with Trend (Superset)
•	RAG only on primary value
•	No line charts in snapshot
•	No roll‑up “score”

Row 2 — Diagnostic KPIs (6 Tiles)
Purpose: Explain why Row 1 looks the way it does.
These are diagnostic, not judgmental.

 Linked to Tile 1: AI Coverage Rate
Tile 4: Repeat‑Use Rate
•	% users active on ≥3 days/week
•	RAG enabled
•	No delta (optional later)
1     Repeat‑Use Rate
2     45%   [RAG]

Tile 5: Multi‑App Usage Rate
•	% users using ≥2 AI apps
•	RAG enabled
1     Multi‑App Usage Rate
2     28%   [RAG]

🔗 Linked to Tile 2: AI Time % of Work Time
Tile 6: Average Daily AI Time per Person
•	Value in minutes/day
•	Neutral color (no aggressive RAG)
1     Average Daily AI Time
2     22 mins / day

Tile 7: Adoption Variance Index
•	Standard deviation
•	RAG enabled (lower = better)
1     Adoption Variance Index
2     0.68   [RAG]

🔗 Linked to Tile 3: Shadow AI Coverage
Tile 8: Shadow AI Time %
•	% of total AI time from shadow tools
•	RAG enabled (inverted)
1     Shadow AI Time %
2     21%   [RAG]

Tile 9: Shadow AI Apps (Count)
•	Count of shadow AI applications
•	RAG enabled (count‑based)
1     Shadow AI Apps
2     4 apps   [RAG]

✅ Row 2 rules (locked):
•	No deltas by default
•	RAG allowed, but visually softer than Row 1
•	No brackets except counts
•	No trends/lines here in v1

✅ PART 2: KPI INVENTORY — WHAT’S IN vs OUT (v1)

✅ KPIs INCLUDED IN v1 (Visible)
These are either in Executive Snapshot or Layer 2 / Drill‑downs.
Adoption / Breadth
•	✅ AI Coverage Rate (Row 1)
•	✅ Approved AI Coverage (Layer 2 / tooling section)
•	✅ Shadow AI Coverage (Row 1)
Depth
•	✅ AI Time % of Active Work Time (Row 1)
•	✅ Median Daily AI Time per Person (Row 2)
•	✅ Avg Active Work Time per Developer (Layer 2 context)
Habit
•	✅ Repeat‑Use Rate (Row 2)
Distribution
•	✅ Adoption Variance Index (Row 2)
•	 High‑Usage Concentration (Layer 2 chart, not tile)
•	 90th Percentile Daily AI Time (Layer 2 chart)
Tooling
•	✅ Approved vs Shadow AI Apps (Row 2 count)
•	✅ Multi‑App Usage Rate (Row 2)
Risk / Governance
•	✅ Shadow AI Time % (Row 2)
•	✅ Approved vs Shadow AI Time (Layer 2 stacked bar)
Drill‑down
•	✅ User × App Heatmap
•	✅ App‑level time spent

❌ KPIs EXCLUDED (v1)
These are intentionally out of scope.
•	❌ Individual productivity deltas
•	❌ User rankings
•	❌ AI “ROI” metrics
•	❌ Enforcement / violation counts
Reason:
Misuse risk + not needed for adoption diagnosis.


Layer 2 
1. What questions Layer 2 MUST answer
Adoption & Distribution
1.	Is AI usage broad or concentrated?
2.	Are there power users skewing time metrics?
3.	Are there users with zero / near zero usage?
Tooling & Governance
4.	Which applications are driving AI time?
5.	Is shadow AI: 
o	used by many users lightly?
o	or few users heavily?
6.	Are approved tools actually being adopted, or just “allowed”?
Habit & Consistency (lightweight)
7.	Are users experimenting or working regularly with AI?
❗ Layer 2 should not answer:
•	Individual performance
•	Productivity impact
•	Who is “good” or “bad”

Chart 1: User × Application Heatmap
Structure 
•	Rows: Users
•	Columns: Applications, grouped as Approved vs Shadow
•	Cell: number + color (heat)
o	Avg daily time conditional on usage
	Metric:
Avg daily AI time per user on days the app was used (last 7 days)
Why this is the sweet spot
•	Removes zero days noise
•	Preserves intensity signal
•	Avoids penalizing users who used AI only 1–2 days
•	Makes shadow AI meaningfully visible without exaggeration
Color (heat):
•	Based on this conditional avg (log or capped scale)
•	Same scale across approved & shadow
Number in cell:
•	Minutes (rounded, e.g., 18m)


Element	Decision
Cell number	Avg daily minutes on days used
Cell color	Same metric, capped / log scale
Column grouping	Approved → Shadow
Row sorting	By total AI time (desc)
Tooltip (optional)	# active days, total weekly time


Chart 2: Application Bubble Chart

Answer app level adoption vs intensity vs risk.
•	X axis: Number of users using the app
•	Y- Axis : Avg daily time per active user (past week)
•	Bubble 
o	Size : Total weekly AI time (team)
o	Colour : Approved vs Shadow 
Why: Measures depth per user
•	Clean separation: 
o	Many users, low depth = experimentation
o	Few users, high depth = power / risk
