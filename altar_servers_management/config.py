"""Configuration module handling environment variables and theme settings."""

import os
from dotenv import load_dotenv

load_dotenv()

DB_URL = os.getenv("DB_URL", "sqlite:///altar_servers.db")
SECRET_KEY = os.getenv("SECRET_KEY", "default_secret")

# Theme & UI Styling Constraints
THEME_CSS = """
<style>
    :root {
        --primary-color: #0B3D91;
        --secondary-color: #D4AF37;
        --background-color: #FFFFFF;
        --text-color: #333333;
    }
    .main-header {
        color: var(--primary-color);
        font-family: 'Helvetica Neue', sans-serif;
        font-weight: 700;
    }
    .metric-card {
        background-color: #F8F9FA;
        padding: 20px;
        border-radius: 10px;
        border-left: 5px solid var(--primary-color);
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        margin-bottom: 15px;
    }
    .stButton>button {
        background-color: var(--primary-color);
        color: white;
        border-radius: 6px;
        border: none;
        padding: 0.5rem 1rem;
        transition: all 0.3s ease;
    }
    .stButton>button:hover {
        background-color: #072a66;
        border-color: var(--secondary-color);
        box-shadow: 0 0 8px var(--secondary-color);
    }
</style>
"""