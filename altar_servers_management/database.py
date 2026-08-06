"""Database engine configuration and session management handling."""

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from config import DB_URL

# echo=False in production to avoid cluttering logs
engine = create_engine(DB_URL, echo=False, connect_args={"check_same_thread": False} if "sqlite" in DB_URL else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    """Context manager engine provider for database sessions."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()