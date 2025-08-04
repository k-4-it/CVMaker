#!/usr/bin/env python3
"""
Flask CV Builder Application Runner
Starts the Flask application on port 5000
"""

import os
import sys
from app import app

if __name__ == '__main__':
    print("Starting CV Builder Flask Application...")
    print("Developer: Khalid Al-Bahri (OMAN - Muscat)")
    print("Support: 93320777 - 77277708")
    print("=" * 50)
    
    try:
        app.run(
            host='0.0.0.0', 
            port=5000, 
            debug=True,
            use_reloader=True
        )
    except Exception as e:
        print(f"Error starting Flask application: {e}")
        sys.exit(1)