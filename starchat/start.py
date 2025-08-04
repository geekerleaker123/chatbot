#!/usr/bin/env python3
"""
Startup script for the Uncensored AI Chatbot - Nous-Hermes-Llama2-GGML
"""

import sys
import subprocess
import importlib.util

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Error: Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        return False
    print(f"✅ Python version: {sys.version.split()[0]}")
    return True

def check_dependencies():
    """Check if required packages are installed"""
    required_packages = [
        ('flask', 'flask'),
        ('requests', 'requests'), 
        ('beautifulsoup4', 'bs4'),
        ('llama_cpp', 'llama_cpp'),
        ('transformers', 'transformers'),
        ('torch', 'torch'),
        ('numpy', 'numpy'),
        ('python-dotenv', 'dotenv'),
        ('flask-cors', 'flask_cors')
    ]
    
    missing_packages = []
    
    for package_name, import_name in required_packages:
        try:
            spec = importlib.util.find_spec(import_name)
            if spec is None:
                missing_packages.append(package_name)
            else:
                print(f"✅ {package_name}")
        except Exception:
            missing_packages.append(package_name)
    
    if missing_packages:
        print(f"\n❌ Missing packages: {', '.join(missing_packages)}")
        print("Please install them using:")
        print("pip install -r requirements.txt")
        return False
    
    return True

def main():
    """Main startup function"""
    print("🚀 Starting Uncensored AI Chatbot - Nous-Hermes-Llama2-GGML")
    print("=" * 60)
    
    # Check Python version
    if not check_python_version():
        sys.exit(1)
    
    print("\n📦 Checking dependencies...")
    if not check_dependencies():
        sys.exit(1)
    
    print("\n✅ All checks passed!")
    print("\n🌐 Starting the web server...")
    print("📱 Open your browser and go to: http://localhost:5000")
    print("⏹️  Press Ctrl+C to stop the server")
    print("=" * 60)
    
    try:
        # Import and run the Flask app
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"\n❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main() 