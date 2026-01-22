import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from routers import api
from database.local_db import init_db
from services.leetcode import leetcode_service
from services.github import github_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger("quantquest")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting LeetELO API...")
    init_db()
    yield
    # Shutdown
    logger.info("Shutting down LeetELO API...")
    await leetcode_service.close()
    await github_service.close()

app = FastAPI(title="LeetELO API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api.router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "Welcome to LeetELO API"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
