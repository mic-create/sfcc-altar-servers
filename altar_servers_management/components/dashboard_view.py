"""UI Components module for high-fidelity metrics construction presentation layout."""

import streamlit as pd_stream
import plotly.express as px
import pandas as pd
from sqlalchemy.orm import Session
from models import Member, Attendance, Finance

def render_dashboard(db: Session):
    pd_stream.markdown("<h1 class='main-header'>Sanctuary Management Control Panel</h1>", unsafe_allow_html=True)
    
    # Query Engine Calculations
    total_m = db.query(Member).count()
    active_m = db.query(Member).filter(Member.status == "Active").count()
    
    col1, col2, col3 = pd_stream.columns(3)
    with col1:
        pd_stream.markdown(f"<div class='metric-card'><h3>Total Guild</h3><h2>{total_m} Members</h2></div>", unsafe_allow_html=True)
    with col2:
        pd_stream.markdown(f"<div class='metric-card'><h3>Active Duty</h3><h2>{active_m} Servers</h2></div>", unsafe_allow_html=True)
    with col3:
        pd_stream.markdown(f"<div class='metric-card'><h3>Present Status</h3><h2>100% Ready</h2></div>", unsafe_allow_html=True)
        
    # Render Plotly Charts tracking data variations
    pd_stream.subheader("Guild Activity Matrix & Trends")
    chart_data = pd.DataFrame({
        'Month': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        'Attendance Rate (%)': [88, 92, 85, 94, 91, 96]
    })
    fig = px.line(chart_data, x='Month', y='Attendance Rate (%)', title="Operational Stability Trend Line")
    fig.update_traces(line_color='#0B3D91')
    pd_stream.plotly_chart(fig, use_container_width=True)