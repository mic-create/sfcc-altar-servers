"""Authentication, access validation, and RBAC utility functions."""

import bcrypt
from sqlalchemy.orm import Session
from models import User, AuditLog

def hash_password(password: str) -> str:
    """Hashes plain text password using bcrypt."""
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    """Verifies plain text password matches stored bcrypt hash."""
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def authenticate_user(db: Session, username: str, password: str) -> User | None:
    """Validates user credentials against database records."""
    user = db.query(User).filter(User.username == username, User.is_active == True).first()
    if user and verify_password(password, user.password_hash):
        return user
    return None

def log_activity(db: Session, user_id: int, action: str):
    """Enforces compliance logging for security audit tracks."""
    log = AuditLog(user_id=user_id, action=action)
    db.add(log)
    db.commit()

def check_permission(user_role: str, allowed_roles: list[str]) -> bool:
    """Evaluates Role-Based Access Control requirements."""
    return user_role in allowed_roles