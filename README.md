# LeetELO

**LeetELO** is a gamified developer dashboard that transforms your technical grind into a competitive progression system. By syncing your LeetCode and GitHub activity, it maps your real-world progress to Valorant-inspired ranks, XP, and a global leaderboard.

Stop just solving problems—start climbing the ranks.

---

## Key Features

- **Multi-Platform Sync**: Seamlessly pull your recent LeetCode submissions and GitHub contributions.
- **Valorant Rank Engine**: A sophisticated ranking system that translates your LeetCode contest rating into tiers from Iron to Radiant.
- **XP & Progression**: Earn XP for every problem solved and code commit, with difficulty-based rewards.
- **Dynamic Leaderboard**: Compete against the top 1000 users worldwide.
- **Activity Heatmaps**: Integrated visualization of your daily consistency across platforms.
- **Rank Decay Risk**: A built-in system to remind you when your skills (and rank) might be getting rusty after 48 hours of inactivity.

## Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) for high-performance async API.
- **Database**: [SQLite](https://www.sqlite.org/) with [SQLAlchemy](https://www.sqlalchemy.org/) ORM.
- **Client**: [HTTPX](https://www.python-httpx.org/) for asynchronous LeetCode GraphQL and GitHub scraping.
- **Environment**: Pydantic for robust configuration management.

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router) & [React 19](https://react.dev/).
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) for modern, utility-first design.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth, premium UI transitions.
- **Charts**: [Recharts](https://recharts.org/) for data-heavy visualizations.

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Docker Setup (Recommended)

The easiest way to get LeetELO running locally is using Docker Compose.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/LeetELO.git
   cd LeetELO
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the `backend/` and `frontend/` directories if needed (refer to `.env.example`).

3. **Spin up the services**:
   ```bash
   docker compose up --build
   ```

4. **Access the application**:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:8000](http://localhost:8000)
   - API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### Manual Setup

If you prefer to run the services without Docker:

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python main.py
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Contributing

We welcome contributions! Whether it's a bug fix, a new feature, or improving documentation, feel free to open an issue or submit a pull request.

---

Built for developers who love the grind.
