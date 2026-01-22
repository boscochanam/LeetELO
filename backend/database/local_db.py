from sqlalchemy import create_engine, Column, Integer, String, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime, timezone
import enum

SQLALCHEMY_DATABASE_URL = "sqlite:///./quantquest.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class RankTier(str, enum.Enum):
    Iron = "Iron"
    Silver = "Silver"
    Gold = "Gold"
    Platinum = "Platinum"
    Diamond = "Diamond"
    Immortal = "Immortal"

class ActivityType(str, enum.Enum):
    leetcode_easy = "leetcode_easy"
    leetcode_medium = "leetcode_medium"
    leetcode_hard = "leetcode_hard"
    commit = "commit"

class UserStats(Base):
    __tablename__ = "user_stats"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    current_rank = Column(String, default="Iron")
    github_url = Column(String, nullable=True)
    total_xp = Column(Integer, default=0)
    lc_rating = Column(Integer, nullable=True)
    lc_global_rank = Column(Integer, nullable=True)
    last_activity = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)

    activities = relationship("ActivityLog", back_populates="user")

class ActivityLog(Base):
    __tablename__ = "activity_log"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user_stats.id"))
    activity_type = Column(String)
    points_earned = Column(Integer)
    timestamp = Column(DateTime, default=datetime.utcnow)
    difficulty = Column(String, nullable=True)
    problem_title = Column(String, nullable=True)

    user = relationship("UserStats", back_populates="activities")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    Base.metadata.create_all(bind=engine)
