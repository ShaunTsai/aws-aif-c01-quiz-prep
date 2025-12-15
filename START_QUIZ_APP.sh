#!/bin/bash
echo "🎓 AWS AIF-C01 Quiz Prep Application"
echo "===================================="
echo ""
echo "📦 Installing dependencies..."
pip3 install -q flask google-genai 2>/dev/null
echo "✅ Ready!"
echo ""
echo "🚀 Starting server..."
echo "📍 Open in browser: http://127.0.0.1:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
cd quiz-app
python3 app.py
