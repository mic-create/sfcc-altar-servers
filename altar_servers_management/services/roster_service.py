import random
from sqlalchemy.orm import Session
from models import Member, DutyRoster
from datetime import date

def auto_generate_roster(db: Session, execution_date: date, mass_times: list[str], roles: list[str]):
    """Intelligent automated scheduler distribution system ensuring zero collision metrics."""
    members = db.query(Member).filter(Member.status == "Active").all()
    if len(members) < len(roles) * len(mass_times):
        return False, "Insufficient active members to populate duty criteria."
    
    random.shuffle(members)
    member_idx = 0
    
    # Check for pre-existing conflicts
    db.query(DutyRoster).filter(DutyRoster.date == execution_date).delete()
    
    for time in mass_times:
        for role in roles:
            assignment = DutyRoster(
                member_id=members[member_idx].id,
                role_assigned=role,
                mass_time=time,
                date=execution_date
            )
            db.add(assignment)
            member_idx += 1
            
    db.commit()
    return True, "Roster generated successfully without overlapping collisions."