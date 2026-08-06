"""SQLAlchemy Data Models representing system entities with strict normalization."""

from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Date, Float, Boolean, Text
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(30), nullable=False, default="Member")  # Administrator, President, etc.
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    member_profile = relationship("Member", back_populates="user", uselist=False)
    audit_logs = relationship("AuditLog", back_populates="user")

class Member(Base):
    __tablename__ = "members"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    email = Column(String(100), unique=True, index=True)
    phone = Column(String(20))
    dob = Column(Date, nullable=False)
    date_joined = Column(Date, default=datetime.utcnow().date)
    set_name = Column(String(30))  # e.g., Senior, Intermediate, Junior
    guardian_name = Column(String(100))
    guardian_phone = Column(String(20))
    address = Column(Text)
    status = Column(String(20), default="Active")  # Active, Inactive, Suspended
    position = Column(String(50), default="Server")

    user = relationship("User", back_populates="member_profile")
    attendance_records = relationship("Attendance", back_populates="member")
    roster_assignments = relationship("DutyRoster", back_populates="member")

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    member_id = Column(Integer, ForeignKey("members.id"), nullable=False)
    event_type = Column(String(50), nullable=False)  # Mass, Meeting, Training, Special Event
    date = Column(Date, nullable=False, index=True)
    status = Column(String(10), nullable=False)  # Present, Absent, Excused

    member = relationship("Member", back_populates="attendance_records")

class DutyRoster(Base):
    __tablename__ = "duty_rosters"

    id = Column(Integer, primary_key=True, index=True)
    member_id = Column(Integer, ForeignKey("members.id"), nullable=False)
    role_assigned = Column(String(50), nullable=False)  # Thurifer, Crucifer, Acolyte 1, Acolyte 2
    mass_time = Column(String(30), nullable=False)  # e.g., "08:00 AM"
    date = Column(Date, nullable=False, index=True)

    member = relationship("Member", back_populates="roster_assignments")

class Finance(Base):
    __tablename__ = "finances"

    id = Column(Integer, primary_key=True, index=True)
    transaction_type = Column(String(20), nullable=False)  # Income, Expense
    category = Column(String(50), nullable=False)  # Levy, Donation, Vestments, Event
    amount = Column(Float, nullable=False)
    date = Column(Date, nullable=False)
    description = Column(Text)

class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, index=True)
    item_name = Column(String(100), unique=True, nullable=False)  # Cassocks, Surplices, etc.
    total_quantity = Column(Integer, nullable=False, default=0)
    available_quantity = Column(Integer, nullable=False, default=0)
    condition_status = Column(String(50), default="Good")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    action = Column(String(255), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="audit_logs")