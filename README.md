# Candidate Filtering & Ranking System

A specialized Next.js application designed for recruiters to create job descriptions with custom scoring weights and automatically rank candidates based on skill match, experience, and location.

## 🚀 Features

### 1. Job Management
- **JD Input**: Recruiters can input job titles, descriptions, and salary ranges.
- **Skill Dictionary**: Interactive UI to quickly tag required and preferred skills.
- **Scoring Configuration**: Custom weights for required skills, preferred skills, experience, and semantic matching.

### 2. Candidate Talent Pool
- **Profile Creation**: Add candidates with specific skills, years of experience, and location.
- **Resume Indexing**: Store full resume text for future semantic matching.

### 3. Intelligent Ranking System (`/find/[id]`)
- **Hard Filtering**: Automatically excludes candidates who do not meet the minimum experience or location requirements.
- **Weighted Scoring**: Calculates a match percentage based on:
  - **Required Skill Match**: High-weight influence on the final rank.
  - **Preferred Skill Match**: Supplementary score boost.
  - **Experience Alignment**: Direct comparison against JD requirements.
- **Explainable UI**: Clearly displays "Matched Skills" vs "Missing Key Skills" for every candidate.

## 🛠️ Tech Stack

- **Frontend**: React 18, Next.js 15 (App Router), Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB via Mongoose
- **Styling**: Modern, minimal UI with responsive Sidebar filtering

## 📂 File Structure

Referencing the project architecture:
- `app/api/db/jobs/[id]`: Fetches specific job requirements and weights.
- `app/api/db/candidates`: Manages the global talent pool.
- `app/find/[id]`: The core ranking engine and recruiter dashboard.
- `models/`: Mongoose schemas for `Job` and `Candidate`.

## ⚙️ Logic Explanation (Assignment Compliance)

1. **Filtering**: The system applies hard constraints first. If a job requires 5 years of experience and is restricted to "London", candidates with 3 years or based in "NYC" are filtered out of the active view.
2. **Scoring Formula**: 
   $$Final Score = (ReqMatch \times W_r) + (PrefMatch \times W_p) + (ExpMatch \times W_e)$$
   Where $W$ represents the weights defined by the recruiter during job creation.
3. **Normalization**: All scores are normalized to a 0-100% scale for easy comparison.

## 🚦 Getting Started

1. Clone the repository.
2. Create a `.env` file with your `MONGO_URI`.
3. Install dependencies:
   ```bash
   npm install