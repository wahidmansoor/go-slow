# 📖 OncoVista Project Roadmap (Detailed Handbook)

---

## **Phase 1 – Foundation Setup (✅ Completed / Ongoing)**

**Goal:** Build the skeleton of the app with a consistent structure across all modules.

### 1.1 Global Files

* `oncovista/app/layout.tsx`
  * Wraps entire app in `<html>`, `<body>`, `<main>`.
  * Loads `globals.css`.
  * Future: theme providers, metadata, head tags.
* `oncovista/app/globals.css`
  * Base styles: typography, resets, body margin, font.
  * Later: Tailwind utilities for consistent design.

### 1.2 Module Directories & Layouts

Each module = folder inside `app/`.

Each has:

* `layout.tsx` → sidebar navigation + wrapper.
* `page.tsx` → dashboard entry point with **card buttons**.

✅ Already created:

* `cdu` (Cancer Day Unit)
* `inpatient`
* `palliative-care`
* `opd`
* `clinical-tools` (with calculators, notes-compiler, notes-export submodules)
* `handbook`
* `education`
* `reports`
* `dashboard`
* `settings`

❌ Removed global `treatment-plans` module → we’ll rely on **`/cdu/treatment-plan`** only.

---

## **Phase 2 – Module Content Scaffolding (🔜 Next Focus)**

**Goal:** Give each module **meaningful subpages** with placeholders, so navigation flows.

---

### 2.1 CDU (Cancer Day Unit)

📂 `oncovista/app/cdu`

Submodules:

* `protocols/page.tsx`
* `regimens/page.tsx`
* `premeds/page.tsx`
* `toxicity/page.tsx`
* `emergencies/page.tsx`
* `calculators/page.tsx`
* `checklist/page.tsx`
* `references/page.tsx`
* `exports/page.tsx`
* `treatment-plan/page.tsx` ✅ (singular confirmed)

Special:

* `regimens/[id]/page.tsx` → detail page (dynamic route).

Next Tasks:

* Add placeholder tables/cards in each.
* Example: `protocols/page.tsx` → simple `<ul>` list of dummy protocol names.

---

### 2.2 Inpatient

📂 `oncovista/app/inpatient`

Submodules:

* `admissions/page.tsx`
* `monitoring/page.tsx`
* `orders/page.tsx`
* `reports/page.tsx`

Next Tasks:

* Admissions → checklist of admission criteria.
* Monitoring → dummy vital signs grid.
* Orders → placeholder for orders list.
* Reports → export/download buttons.

---

### 2.3 Palliative Care

📂 `oncovista/app/palliative-care`

Submodules:

* `symptoms/page.tsx`
* `emergencies/page.tsx`
* `calculators/page.tsx`
* `guidelines/page.tsx`

Next Tasks:

* Symptoms → symptom control list.
* Emergencies → placeholders like “Bleeding”, “Airway obstruction”.
* Calculators → start with morphine dose converter.
* Guidelines → placeholder markdown text.

---

### 2.4 OPD

📂 `oncovista/app/opd`

Submodules:

* `clinic-checklist/page.tsx`
* `referral-criteria/page.tsx`
* `screening/page.tsx`
* ~~`visits/page.tsx`~~ ❌ (removed)

Next Tasks:

* Screening → show available screening programs (Breast, Cervical, CRC).
* Referral criteria → dummy referral guidelines.
* Checklist → placeholder cards.

---

### 2.5 Handbook

📂 `oncovista/app/handbook`

Sections:

* `sections/breast-cancer/page.tsx`
* `sections/lung-cancer/page.tsx`
* Future: add colon, prostate, etc.

Next Tasks:

* Add dummy markdown content in each section (headings, paragraphs).
* Later: connect to database of guidelines.

---

### 2.6 Education

📂 `oncovista/app/education`

Submodules:

* `lessons/chemo-basics/page.tsx`
* `lessons/radiotherapy-intro/page.tsx`
* Future: add exams, quizzes.

Next Tasks:

* Insert sample “Lesson 1” text.
* Add a “Start Quiz” button (placeholder).

---

### 2.7 Clinical Tools

📂 `oncovista/app/clinical-tools`

Submodules:

* `calculators/page.tsx` (and possible children for BMI, BSA, etc.)
* `notes-compiler/page.tsx`
* `notes-export/page.tsx`

Next Tasks:

* Calculators → dummy input/output form.
* Notes Compiler → textarea + “Generate Note” button.
* Notes Export → buttons to export PDF/DOCX.

---

### 2.8 Reports

📂 `oncovista/app/reports`

Submodules:

* Add: `clinical/page.tsx`, `admin/page.tsx`

Next Tasks:

* Clinical Reports → placeholder list of patient reports.
* Admin Reports → dummy charts.

---

### 2.9 Dashboard

📂 `oncovista/app/dashboard`

Next Tasks:

* Create overview cards linking to modules (CDU, Inpatient, etc.)

---

### 2.10 Settings

📂 `oncovista/app/settings`

Next Tasks:

* Add `preferences/page.tsx` → dark/light theme toggle placeholder.
* Add `users/page.tsx` → dummy list of users.

---

## **Phase 3 – Shared Components & Styling (🏗 Coming Soon)**

Goals:

* Create a **UI components library** (`oncovista/components/`):
  * Sidebar
  * Card
  * Button
  * Table
* Use **Shadcn/ui** + Tailwind for consistency.
* Theme management:
  * Colors
  * Typography
  * Spacing

Deliverable:

* Each module dashboard should use **same card grid layout**.
* Sidebar navigation consistent across modules.

---

## **Phase 4 – Backend Integration (Future)**

### 4.1 Supabase / Firebase

* Store:
  * Regimens
  * Protocols
  * Notes templates
* Enable:
  * CRUD endpoints
  * Real-time sync

### 4.2 Authentication

* Add sign-in/out.
* Protect some routes.

### 4.3 APIs

* Add calculators as backend functions.
* Export endpoints (PDF, DOCX).

---

## **Phase 5 – Intelligence Layer**

* Integrate RAG AI:
  * Notes Compiler → structured markdown notes.
  * Handbook Q&A → retrieve guideline snippets.
* Treatment Plan Selector:
  * Logic based on disease/stage/biomarkers.

---

## **Phase 6 – Final Polish & Deployment**

* Responsive design for tablet/desktop.
* Accessibility.
* Add icons to all card buttons.
* Dark/light toggle.
* Deploy to Vercel.

---

# 📌 Current Status

✅ Phase 1: Structure done
🔜 Phase 2: Scaffolding modules with placeholder content

---

## **Phase 1 – Foundation Setup (✅ Completed)**

* **Global layout:** `app/layout.tsx` created and cleaned up.
* **Globals.css:** placeholder confirmed, still to be expanded with Tailwind utilities.
* **Module layouts:** Confirmed with PowerShell that all `layout.tsx` files exist (CDU, Inpatient, OPD, Palliative, etc.).
* **Sidebar refactor:** Extracted from inline `layout.tsx` into a **dedicated `components/common/Sidebar.tsx`**.
* **Topbar & Shell:** Created reusable `Topbar.tsx` and `Shell.tsx` for consistent app chrome.
* **Root layout integration:** `app/layout.tsx` now wraps everything with `<Shell>` (Sidebar + Topbar + content).

✅ Phase 1 is now **fully completed**.

---

## **Phase 2 – Module Content Scaffolding (🚧 In Progress)**

* Directory scaffolding reviewed for CDU, Inpatient, Palliative, OPD, Handbook, Education, Clinical Tools, Reports, Dashboard, Settings.
* Placeholder pages still pending (tables, lists, cards).
* ❌ Removed `opd/visits` and global `treatment-plans` to avoid duplication.

Next immediate step: start filling CDU and Inpatient with dummy content (tables, checklists, vitals grid).

---

## **Phase 3 – Shared Components & Styling (🏗 Started)**

* Began **shared components extraction**:
  * Sidebar (✅)
  * Topbar (✅)
  * Shell wrapper (✅)

Next:

* Add card, button, and table components using Shadcn/ui.
* Start globals.css theming.

---

## 📌 Current Status

* **Phase 1 (Foundation)** → ✅ Completed
* **Phase 2 (Module Scaffolding)** → 🚧 Started (modules exist but content placeholders pending)
* **Phase 3 (Shared Components)** → 🏗 Planned next
