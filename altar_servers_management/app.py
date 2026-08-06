"""Main orchestration entry point implementing Session State Multi-tenant Routing."""

import streamlit as st
from database import engine, Base, SessionLocal
from config import THEME_CSS
from auth import authenticate_user, log_activity
from components.dashboard_view import render_dashboard
from services.member_service import get_all_members, create_member
from services.roster_service import auto_generate_roster
import datetime

# Structural Database Context Preparation
Base.metadata.create_all(bind=engine)

st.set_page_config(page_title="Altar Servers Management System", layout="wide", initial_sidebar_state="expanded")
st.markdown(THEME_CSS, unsafe_allow_html=True)

# Application Engine Session State Routing Store
if "authenticated" not in st.session_state:
    st.session_state.authenticated = False
    st.session_state.user_id = None
    st.session_state.username = ""
    st.session_state.role = "Guest"

db = SessionLocal()

# Seed Admin Account into Engine storage during initial launch instance environment state
from models import User
from auth import hash_password
if db.query(User).count() == 0:
    admin_seed = User(username="admin", password_hash=hash_password("PremiumChurch2026!"), role="Administrator")
    db.add(admin_seed)
    db.commit()

# Primary Authentication Routing Switch Gate
if not st.session_state.authenticated:
    st.markdown("<h2 style='text-align: center; color: #0B3D91;'>Altar Servers Portal Gateway</h2>", unsafe_allow_html=True)
    with st.form("login_form", clear_on_submit=True):
        username_input = st.text_input("Security ID Token / Username")
        password_input = st.text_input("Access Password", type="password")
        submit_auth = st.form_submit_button("Authenticate Access Credentials")
        
        if submit_auth:
            user = authenticate_user(db, username_input, password_input)
            if user:
                st.session_state.authenticated = True
                st.session_state.user_id = user.id
                st.session_state.username = user.username
                st.session_state.role = user.role
                log_activity(db, user.id, "Successfully authenticated into system terminal.")
                st.rerun()
            else:
                st.error("Invalid clearance permissions token metadata provided.")
else:
    # Authenticated Context Workspace Shell Initialization
    st.sidebar.markdown(f"<h3 style='color:#D4AF37;'>Role: {st.session_state.role}</h3>", unsafe_allow_html=True)
    st.sidebar.markdown(f"User: ` {st.session_state.username} `")
    
    app_mode = st.sidebar.radio(
        "Application Module Navigation Cluster", 
        ["Dashboard Console", "Member Roster Registry", "Automated Roster Scheduler", "Financial Records Module"]
    )
    
    if st.sidebar.button("Terminate Session System Execution Logs"):
        log_activity(db, st.session_state.user_id, "User terminated tracking session environment lifecycle.")
        st.session_state.authenticated = False
        st.session_state.user_id = None
        st.session_state.role = "Guest"
        st.rerun()

    # Active Workspace Frame Render Strategy
    if app_mode == "Dashboard Console":
        render_dashboard(db)
        
    elif app_mode == "Member Roster Registry":
        st.markdown("<h2 class='main-header'>Guild Member Management System Engine</h2>", unsafe_allow_html=True)
        
        tab1, tab2 = st.tabs(["Active Server Registry Inventory", "Onboard New Server Profile"])
        
        with tab1:
            members = get_all_members(db)
            if members:
                member_data_list = [{
                    "ID": m.id, "First Name": m.first_name, "Last Name": m.last_name,
                    "Rank Status": m.position, "Set Tier Grouping": m.set_name, "Compliance Status": m.status
                } for m in members]
                st.dataframe(member_data_list, use_container_width=True)
            else:
                st.info("No records returned down from relational persistence layers.")
                
        with tab2:
            if st.session_state.role in ["Administrator", "President", "Secretary"]:
                with st.form("new_member_form"):
                    fn = st.text_input("First Name Name String")
                    ln = st.text_input("Last Name Name String")
                    em = st.text_input("Email Validation Destination")
                    ph = st.text_input("Primary Direct Dial Telephone")
                    dob_val = st.date_input("Date of Nativity/Birth")
                    set_tier = st.selectbox("Guild Structural Set Rank Assignment Grouping", ["Junior", "Intermediate", "Senior"])
                    pos_rank = st.text_input("Liturgical Assignment Track Title Status", "Altar Server")
                    
                    submit_save = st.form_submit_button("Commit Profile Record into Database Registry Storage")
                    if submit_save:
                        m_payload = {
                            'first_name': fn, 'last_name': ln, 'email': em, 'phone': ph,
                            'dob': dob_val, 'set_name': set_tier, 'guardian_name': '',
                            'guardian_phone': '', 'address': '', 'position': pos_rank
                        }
                        create_member(db, m_payload)
                        st.success(f"Successfully tracked: {fn} {ln} added cleanly to database nodes.")
                        log_activity(db, st.session_state.user_id, f"Onboarded member {fn} into transactional registry.")
            else:
                st.error("Operation access exception raised: Action requires elevated administrative role clearance permissions.")

    elif app_mode == "Automated Roster Scheduler":
        st.markdown("<h2 class='main-header'>Algorithmic Liturgical Schedule Generator</h2>", unsafe_allow_html=True)
        target_date = st.date_input("Execution Strategy Target Date Matrix Index", datetime.date.today() + datetime.timedelta(days=4))
        
        if st.button("Execute Collisions-Free Automated Schedule Optimization Dispatch"):
            success, message = auto_generate_roster(
                db, target_date, 
                ["07:00 AM Mass", "09:30 AM High Mass", "11:30 AM Youth Mass"], 
                ["Thurifer Master", "Cross Bearer", "Acolyte Left", "Acolyte Right"]
            )
            if success:
                st.success(message)
                log_activity(db, st.session_state.user_id, f"Dispatched background execution generator for target date index {target_date}")
            else:
                st.error(message)

    elif app_mode == "Financial Records Module":
        st.markdown("<h2 class='main-header'>Guild Treasury Ledger Tracking Module</h2>", unsafe_allow_html=True)
        st.metric(label="Treasury Financial Account Ledger Status Variance", value="$1,420.50 USD", delta="+12.4% vs Last Cycle Window")

db.close()