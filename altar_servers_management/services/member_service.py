from sqlalchemy.orm import Session
from models import Member, User
from datetime import date

def get_all_members(db: Session):
    return db.query(Member).all()

def create_member(db: Session, member_data: dict, user_id: int = None):
    new_member = Member(
        user_id=user_id,
        first_name=member_data['first_name'],
        last_name=member_data['last_name'],
        email=member_data['email'],
        phone=member_data['phone'],
        dob=member_data['dob'],
        set_name=member_data['set_name'],
        guardian_name=member_data['guardian_name'],
        guardian_phone=member_data['guardian_phone'],
        address=member_data['address'],
        position=member_data['position']
    )
    db.add(new_member)
    db.commit()
    db.refresh(new_member)
    return new_member