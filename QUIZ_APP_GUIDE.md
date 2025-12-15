# 🎓 AWS AIF-C01 Quiz Prep App - Quick Start Guide

## ✅ What's Built

Your quiz app is **ready and running** at: **http://127.0.0.1:5000**

### Features
- ✅ 224 AWS AI Practitioner exam questions loaded
- ✅ All correct answers from CSV integrated
- ✅ Gemini 3 Pro AI explanations for wrong answers
- ✅ Progress tracking and scoring
- ✅ Clean, responsive UI

## 🚀 How to Use

### Starting the App

**Option 1: Already Running!**
The app is currently running. Just open: http://127.0.0.1:5000

**Option 2: Start Manually**
```bash
./START_QUIZ_APP.sh
```

**Option 3: Start from quiz-app folder**
```bash
cd quiz-app
python3 app.py
```

### Using the Quiz

1. **Left Panel**: Browse all 224 questions
   - Click any question to view it
   - Green = answered correctly
   - Red = answered incorrectly

2. **Right Panel**: Answer questions
   - Read the question
   - Click your answer choice
   - If wrong → AI explains why (using Gemini 3 Pro)
   - If correct → Move to next question

3. **Top Stats**: Track your progress
   - Questions answered / Total questions
   - Current score percentage

## 🤖 AI Explanations

When you select a wrong answer:
- Gemini 3 Pro analyzes the question
- Explains why your answer is wrong
- Explains why the correct answer is right
- Provides key AWS concepts to remember

Uses **LOW thinking level** for fast responses (~2-3 seconds).

## 📁 Project Structure

```
quiz-app/
├── app.py                 # Flask backend with Gemini 3 Pro
├── questions.json         # 224 questions with answers
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main page
└── static/
    ├── style.css         # Styling
    └── script.js         # Frontend logic
```

## 🔧 Technical Details

- **Backend**: Flask (Python)
- **AI Model**: Gemini 3 Pro Preview (gemini-3-pro-preview)
- **Thinking Level**: LOW (fast responses)
- **Location**: global (required for Gemini 3 Pro)
- **Frontend**: Vanilla JavaScript (no frameworks)

## 🛠️ Troubleshooting

### App won't start?
```bash
pip3 install flask google-genai
cd quiz-app
python3 app.py
```

### AI explanations not working?
Make sure you're authenticated with Google Cloud:
```bash
gcloud auth application-default login
```

### Port 5000 already in use?
Edit `quiz-app/app.py` and change the port:
```python
app.run(debug=True, host='127.0.0.1', port=5001)
```

## 📊 Question Types

- **Single Choice**: Most questions (select one answer)
- **Multiple Choice**: Some questions (select 2-4 answers)
- **Matching**: A few questions (match items)

## 🎯 Study Tips

1. Go through all 224 questions
2. Focus on questions you get wrong
3. Read the AI explanations carefully
4. Review AWS service names and use cases
5. Retake questions you missed

## 📝 Notes

- Questions are from the actual AIF-C01 exam prep materials
- Answers verified from official answer key (answers.csv)
- AI explanations are generated in real-time
- Your progress is tracked in the browser session

Good luck with your AWS AI Practitioner certification! 🚀
