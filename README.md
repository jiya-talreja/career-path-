# career-path-
Career Trajectory Simulator that uses NLP and scenario modeling to help students compare Software Development and Content Creation through trait analysis, tradeoffs, and future simulations.
# Career Path

> An NLP-powered career decision simulator — not a recommender.

Career Path helps students compare two very different career routes — **Software Developer** and **Content Creator** — by turning their answers into behavioral traits, then simulating realistic trajectories and trade-offs for each path. It never tells you what to become. It shows you what might happen if you do.

---

## ⚠️ Project Status

This repository currently contains **only frontend UI code** and **backend test scripts for NLP-based trait extraction**. It does **not** yet include the full simulation engine, career models, trajectory/trade-off logic, or a production deployment. This is an early-stage proof of concept, not a finished product — treat it as a working sketch of the idea, not the complete system.

---

## How It Works (Planned Architecture)

```
Questions
  ↓
NLP Trait Extraction
  ↓
Student Profile
  ↓
Career Models (Developer / Creator)
  ↓
Trajectory Simulation
  ↓
Trade-off Analysis
  ↓
Conflict Detection
  ↓
Human Decision
```

The system never makes the final call — it surfaces possibilities, trade-offs, and contradictions, and leaves the decision to the user. See [Human-in-the-Loop](#human-in-the-loop) below.

---

## Tech Stack

- **Frontend:** _[add your framework — e.g., React, HTML/CSS/JS]_
- **Backend (test scripts only):** Python, [spaCy](https://spacy.io/)
- **Planned:** Google Gemini API for dynamic, conversational question generation (replacing the current static question set)

---

## Repository Structure

```
career-path/
├── frontend/     # UI code
├── backend/      # NLP test scripts (trait extraction prototypes)
└── README.md
```

_(Update this section to match your actual folder layout.)_

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/jiya-talreja/career-path-.git
cd career-path-

# Frontend
cd frontend
npm install
npm run dev

# Backend test scripts
cd ../backend
python test_nlp.py
```


---

## Roadmap

- [ ] Full trait-classification backend (beyond test scripts)
- [ ] Career trajectory simulation engine
- [ ] Trade-off and conflict-detection logic
- [ ] Gemini-powered dynamic interview layer
- [ ] Production deployment

---

## Human-in-the-Loop

Career Path is intentionally **not** a recommendation engine. It models trajectories, compares trade-offs, and flags contradictions in a student's stated priorities — but the final choice (Developer, Creator, or Not Sure Yet) is always made by the human, never the system.


