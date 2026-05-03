2. Chart 1 — Application Usage Bubble Chart (PRIMARY)
Objective
Answer application level adoption vs depth vs governance risk in a single view.
This chart establishes system level context before any entity level drill down.
________________________________________
Chart Structure
•	X axis: Number of users using the application
•	Y axis: Average daily AI time per active user (past week)
Bubble encoding
•	Size: Total weekly AI time (team)
•	Color: Approved vs Shadow AI
________________________________________
Why This Chart Exists
•	Measures depth per user, not just total time
•	Separates experimentation from dependency
•	Makes shadow AI impact visible without exaggeration
________________________________________
Interpretation Patterns (Manager Guidance)
•	Many users + low depth → experimentation / early adoption
•	Few users + high depth → power usage / dependency risk
•	Large shadow bubbles → governance exposure worth attention
•	Approved apps with low depth → tools are allowed but not adopted
________________________________________
Relationship to Other Views
•	This chart should always be reviewed before the Heatmap
•	It answers “Which tools matter?” before asking “Who is using them?”

Question	Answered?
Which apps are widely adopted?	✅ (X axis)
Which apps are deeply used?	✅ (Y axis)
Which apps dominate total AI time?	✅ (Size)
Is shadow AI niche or impactful?	✅
Are approved tools actually sticky?	✅

________________________________________
Quadrant Orientation 
•	X axis: Number of users (Less → More)
•	Y axis: Average daily AI usage time per active user (Less → More)
✅ Final Quadrant Mapping (LOCKED)
Quadrant	Users (X axis)	Avg Daily AI Time (Y axis)	Quadrant Meaning
Q1	More users	More	Broad & Deep Usage
Q2	Fewer users	More	Concentrated / Power Usage
Q3	Fewer users	Less	Low Adoption / Low Engagement
Q4	More users	Less	Broad but Shallow Usage
This mapping now fully reflects your intent.
________________________________________


   Quadrant Interpretation, Actions & Thresholds 
Quadrant	What This Represents	Recommended Manager Actions	Default Threshold Logic (v1)
Q1 – Broad & Deep Usage	Many users using the tool regularly and deeply; AI is embedded in daily workflows	• Treat as a maturity signal
• Share best practices across teams
• Ensure reliability, scale, and support
• If shadow AI appears here → prioritize migration to approved tools	Users ≥ P50
Avg daily AI time ≥ P50
Q2 – Concentrated / Power Usage	Few users driving deep usage; potential dependency on specialists or champions	• Identify power users and document workflows
• Reduce knowledge silos by spreading usage
• If shadow AI → high governance and dependency risk	Users < P50
Avg daily AI time ≥ P50
Q3 – Low Adoption / Low Engagement	Limited adoption and light usage; tool is neither widespread nor impactful	• Assess relevance to team workflows
• Decide whether to promote, reposition, or deprecate
• Low urgency unless shadow AI volume increases	Users < P50
Avg daily AI time < P50
Q4 – Broad but Shallow Usage	Many users trying the tool, but usage remains light and non habitual	• Focus on enablement, templates, and training
• Identify concrete use cases to deepen usage
• Track movement toward Q1 over time	Users ≥ P50
Avg daily AI time < P50
Threshold Notes (Unchanged)
•	Percentile based (default P50 / median)
•	Computed per time window (week / month)
•	Thresholds are not shown to end users
________________________________________
Updated Helper Text (Aligned to New Quadrants)
Bubble Chart Helper Text (Static)
“Applications are positioned by adoption breadth (number of users) and usage depth (average daily time per user).
Quadrants indicate whether usage is broad, deep, shallow, or concentrated.”
________________________________________
Quadrant Hover Tooltips 
•	Q1:
“Broad and deep usage: many users rely on this application regularly.”
•	Q2:
“Concentrated usage: deep usage by a small number of users; potential dependency risk.”
•	Q3:
“Low adoption and low engagement: limited impact so far.”
•	Q4:
“Broad but shallow usage: many users have tried the tool, but usage is light.”
________________________________________
2.1 Primary Risk Signal 
Surface material governance or dependency risk without requiring managers to interpret visuals manually or triggering alarmist behavior.

Trigger Conditions (ANY true)
A Primary Risk Signal badge must appear when any Shadow AI application is in:
•	Q1 — Broad & Deep Usage (More users + More avg daily usage), or
•	Q2 — Concentrated / Power Usage (Less users + More avg daily usage)
These quadrants indicate that shadow AI is materially embedded in work, either broadly or through power users.

Badge Definition
•	Label: Primary Risk Signal
•	Placement: Near the Application Usage Bubble Chart title
Color logic
•	Amber → Shadow AI in Q1 (broad but unapproved operational usage)
•	Red → Shadow AI in Q2 (concentrated dependency on unapproved tools)
Behavior
•	Informational only
•	Non blocking
•	No alerts, modals, or enforcement actions

Risk Badge Helper Text
“One or more unapproved AI applications are being used deeply in daily work.
This may indicate governance or dependency risk worth attention.”

Explicit Non Goals
•	❌ Not a compliance violation
•	❌ Not an alert or enforcement trigger
•	❌ Not a user level signal

________________________________________

2.2 Quadrant Movement / Transition View 
Purpose
Show how application usage patterns evolve over time, not just their current position.
This enables managers to answer:
“Is usage moving toward healthier patterns or increasing risk?”

Movement Definition
For each application:
•	Compute previous quadrant
•	Compute current quadrant
•	Compare across selected time windows
(default: Week over Week; Month over Month supported)
________________________________________
Supported Movements 
Movement	Interpretation
Q4 → Q1	Successful enablement; broad usage deepened into workflows
Q3 → Q4	Increased awareness and access; experimentation expanding
Q2 → Q1	Dependency reduced through broader adoption
Q1 → Q2	Emerging concentration risk; usage narrowing to fewer users
Shadow Q4 → Shadow Q2	Escalating governance and dependency risk
________________________________________
UI Representation (Superset Friendly)
Required (v1)
•	Small indicator on each bubble: ↑ ↓ ↔
•	Tooltip displays: 
o	Previous quadrant
o	Current quadrant
o	Time window (WoW / MoM)
________________________________________
Movement Helper Text
“Movement between quadrants shows how application usage is evolving over time.
Pay attention to shadow AI moving into high usage quadrants.”



Notes on Threshold Logic (Important)
•	Thresholds are relative, not absolute
o	Percentile based (default: P50 / median)
o	Automatically adapts across teams, orgs, and sizes
•	Threshold logic should be computed per time window (week / month)
•	Thresholds are not shown explicitly to end users
•	The goal is classification, not scoring
✅ This is fully compatible with Apache Superset
✅ No hard coded values required
✅ No rework when org size changes
________________________________________
How This Fits into the Overall Dashboard (Sanity Check)
•	Executive Snapshot answers: “Is something off?”
•	Bubble Chart quadrants answer: “What kind of usage is this?”
•	Heatmap answers: “Where exactly is this happening?”
________________________________________


-----------------------------------------------------------------------------------------------------------
Chart 2: User-levels × Application Heatmap
Structure 
•	Rows: Should be changeable, with a dropdown list in the Header.
o	Default – User -1 level.
o	Value: User Org
	User Org Range :  User -1 level to User level ;
	User groups, Dept, Org .. etc
	User Usage Maturity
	Power Users, Users 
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
Rationale:
This is a diagnostic drill down and should follow the app level view.
________________________________________
1. Row Level Logic (Dynamic & Role Aware)
Let:
•	X = organizational level of the logged in user
•	L = selected Row Level
✅ Core Rule
•	Rows show entities at level L
•	Table Filter expose entities at level L+1 (immediate parent level)
This enforces a parent → child scoping model.
________________________________________
2. Default Behavior (LOCKED)
•	Default Row Level = X 1 (direct report entities)
•	Default Filter = “All” at level X
Examples:
•	CEO → Rows = Super Orgs → Filter = Company (implicit)
•	Org Leader → Rows = Teams → Filter = Org
________________________________________
3. Allowed Row Levels (Role Aware)
Logged in User Level	Allowed Row Levels
CEO	Super Org → Org → Team → Individual
Super Org Leader	Org → Team → Individual
Org Leader	Team → Individual
Team Manager	Individual only (dropdown hidden/disabled)
❌ No upward navigation
❌ No skipping hierarchy levels________________________________________
4. Parent Filter Logic (NEW — CLARIFIED)
When Row Level = L, the dashboard exposes a parent level filter at L+1.
✅ Examples
Row Level (Rows)	Filter Level (Available as Filter)
Super Org	Company
Org	Super Org
Team	Org
Individual	Team
Behavior
•	Filter values = only parents of the visible rows
•	Filter label updates dynamically: 
o	“Super Org”
o	“Org”
o	“Team”
✅ Rows = children
✅ Filter = parents
________________________________________
5. Heatmap Structure (Reaffirmed)
Rows
•	Entities at selected Row Level (L)
•	Default sorted by Total AI time (desc) within level
Columns
•	AI Applications
•	Grouped: Approved → Shadow
Cell Metric (UNCHANGED)
•	Avg daily AI time on days the app was used (last 7 days)
Why
•	Removes zero day noise
•	Preserves intensity signal
•	Fair across entities and levels
Cell Display
•	Number: minutes (rounded, e.g., 18m)
•	Color: same metric, capped/log scale
•	Same scale across approved & shadow
________________________________________
6. UX Guardrails (Explicit)
•	Helper text under heatmap title: 
“Showing {{Row Level}} reporting to you”
•	Filter resets to default on dashboard reload
•	No persistence across sessions
•	No cross level mixing (e.g., Teams + Users together)
