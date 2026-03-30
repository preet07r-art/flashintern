# FlashIntern

FlashIntern is a micro-internship marketplace designed for students, freelancers, and businesses. Users can sign up as **Workers** to find and complete short tasks for quick pay, or as **Posters** to outsource small projects and get work done efficiently.

> **Note:** This repository currently focuses on the **Frontend UI**. All pages have been built using HTML, CSS (Custom Properties), and vanilla JavaScript. 

## Features (Frontend UI Complete)
- **Landing Page:** Marketing hero, how-it-works, categories.
- **Authentication:** Worker vs. Poster selection, Signup, Login, Onboarding.
- **Worker Flow:** Dashboard with AI Assistant banner, Browse Tasks with filters, Task Details, My Tasks (Active/Submitted/Completed), and Profile/Portfolio.
- **Poster Flow:** Dashboard (Open/Under Review/Completed), Post a Task form with live preview, Ratings flow.
- **Network:** Searchable directory of Workers and Posters.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JS
- **Backend (Stub):** Node.js + Express.js (currently serves static UI files)
- **Database (Planned):** PostgreSQL / MongoDB
- **Payments (Planned):** Stripe Escrow

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   cd flashintern
   ```
2. Install the dependencies for the Express UI server:
   ```bash
   npm install
   ```
3. Set up the environment variables:
   Run the following command or copy `.env.example` to `.env` manually.
   ```bash
   cp .env.example .env
   ```
   *(Currently, these are just placeholders as the backend logic is not wired).*

### Running the App
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application. You can navigate through the entire UI flow via the provided links buttons on the pages.
