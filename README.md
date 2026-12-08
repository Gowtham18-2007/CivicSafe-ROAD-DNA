# CivicSafe ROAD DNA - Smart Road Hazard Reporting and Authority Resolution System

## Problem Statement

Urban and semi-urban commuters daily face dangerous road hazards such as deep potholes, waterlogging, fractured pavements, missing traffic signs, and poor street lighting. Existing municipal complaint portals lack structured verification, allowing duplicate or fake reports to overload officials while leaving genuine citizens unaware of which government department handles their locality, whether an authority accepted their report, or when the repair will finish. Traffic police and municipal road engineering teams also struggle with fragmented cross-device intake, unprioritized hazard severity, and limited visibility into repair completion or delay reasons.

## Description

CivicSafe ROAD DNA is a role-based civic road safety web platform (Team ID: 177 | Project ID: HS093 | Title ID: RS_MP_01) that connects Citizens, System Admin, and Police/Municipal Road Authorities in a single structured workflow. Citizens authenticate with Google or Email/Phone OTP and submit multi-hazard road complaints (up to 3 issue types per report) with GPS-verified area selection, descriptions, voice notes, and photo evidence. Every incoming submission first reaches the Admin Control Inbox, where Admin receives real-time login alerts, filters out fake/spam reports, and routes genuine complaints by city/place to the matched Traffic Police and Municipal Road Engineering department. Only after Admin approval does the system compute the AI-driven Road DNA Health Score, severity risk profile, and Predicted Resolution Duration (PDR), preventing premature or unverified metrics. Finally, matched Authorities acknowledge receipt directly to both User and Admin, confirm or refine the expected resolution PDR window, verify site damage, upload optional completion proof, and mark repairs Completed or Not Completed with an explicit delay reason.

## Key Features

- Multi-Hazard Citizen Intake & GPS Area Verification: Submit up to 3 combined road problems with mandatory checklist validation, live area search verification, optional photo/voice notes, and an offline Cross-Device Admin Sync Link bridge.
- Strict Per-Email Citizen Privacy Isolation: Authenticated citizens only view their own submitted reports across Home, My Reports, AI Analysis, Road DNA, and Profile dashboards.
- Admin Moderation Inbox & Instant Alert Notifications: Dedicated Admin portal (`gowthambit18@gmail.com`) with header bell badges, login popup alerts, 3-column inspection cards, Accept/Reject Fake actions, and searchable Authority/Department dispatch tracking.
- Post-Approval AI Diagnosis & Road DNA Scoring: Generates realistic, report-specific Road DNA Health Scores (0–100), hazard confidence, traffic risk levels, and AI-predicted resolution times only after Admin approval.
- Dual AI & Authority Predicted Resolution Time (PDR): Displays the expected repair duration window below the Road DNA score so citizens know when to verify resolution without indefinite waiting.
- Authority Verification, Receipt & Completion Workflow: Enables city authorities to send "Received / Accepted" notifications to both User and Admin, update completion vs. "Not Completed" delay reasons, and attach optional completion proof.
- City-to-Department Automated Routing & Authority Profiles: Maps complaints across Tamil Nadu and Bengaluru corridors (Coimbatore, Sathyamangalam, Erode, Tiruppur, Chennai, Madurai, Salem, Trichy, Pollachi, Bengaluru) to respective Traffic Police and Municipal Corporations.
- Multilingual Support & Live Status Polling: Built-in multi-language switching (`i18n.js`) alongside automatic cloud and local sync polling.

## Technologies Used

- Frontend: HTML5, CSS3, Tailwind CSS, Vanilla JavaScript (ES6+)
- Mapping & Geolocation: Leaflet.js interactive maps, browser Geolocation API, city/area geocoding catalog
- Backend & Database: Supabase PostgreSQL with Row-Level Security (RLS) policies and Supabase Realtime subscriptions
- Authentication & Storage: Supabase Auth (Google OAuth & Email OTP), Supabase Storage (`report-photos` bucket)
- Media & Voice APIs: Web MediaRecorder API and FileReader image/proof encoding

## Tools Used

- Visual Studio Code (Code editing and workspace management)
- Git and GitHub (Version control and repository hosting)
- GitHub Pages (Static web deployment and hosting)
- Supabase Dashboard & SQL Editor (Database schema, RLS policies, and authentication configuration)
- Google Chrome DevTools & Headless Chrome CDP (End-to-end UI, responsive, and workflow testing)

## Team Members

| Name | Roll Number | Role |
|---|---|---|
| GOWTHAM KOLANDASAMY | 7376251CS192 | Team Lead, Full-Stack Architecture & Supabase Integration |
| SANJAY S S | 7376251CS383 | Frontend UI & Citizen Reporting Module |
| KEERTHIVASAN K | 7376251CS257 | AI Analysis & Road DNA Scoring Logic |
| SEDHURAMAN R | 7376251CS394 | Admin Control, Moderation & Dispatch Workflows |
| RITHIKA M K | 7376251EC277 | Authority Portal, PDR & Verification Module |
| DHANUSHIYA J | 7376252AL116 | Database Testing, Quality Assurance & Documentation |

## How to Run

1. Open the live deployed application directly at:
   https://gowtham18-2007.github.io/CivicSafe-ROAD-DNA/
2. Or clone the repository to run locally:
   `git clone https://github.com/Gowtham18-2007/CivicSafe-ROAD-DNA.git`
3. Navigate into the project directory:
   `cd CivicSafe-ROAD-DNA`
4. Verify `supabase-config.js` contains your Supabase Project URL and public anon key (with RLS policies configured via Supabase SQL Editor).
5. Serve the static files using Python HTTP server or VS Code Live Server:
   `python -m http.server 8000`
6. Open `http://localhost:8000/login.html` in your browser to access the Citizen, Admin, and Authority portals.
