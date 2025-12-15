# AWS AIF-C01 Quiz Prep Application

Interactive quiz app with AI-powered explanations using Gemini 3 Pro.

## Features

- 224 AWS AI Practitioner exam questions
- Click answers to check if correct
- AI explanations for wrong answers using Gemini 3 Pro
- Track your progress and score
- Clean, responsive UI

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Set up Google Cloud credentials (if not already configured):
```bash
gcloud auth application-default login
```

3. Run the app:
```bash
python app.py
```

4. Open your browser to: http://127.0.0.1:5000

## Usage

- Click any question in the left panel to view it
- Click an answer option to submit
- If wrong, Gemini 3 Pro will explain why
- Green = correct, Red = incorrect
- Track your progress at the top

## Tech Stack

- Backend: Flask (Python)
- Frontend: Vanilla JavaScript
- AI: Google Gemini 3 Pro Preview
- Data: 224 questions from AWS AIF-C01 exam
