# 🎓 AWS AIF-C01 Quiz Prep Application

An interactive quiz application for AWS AI Practitioner (AIF-C01) exam preparation, powered by Google Gemini 3 Pro for intelligent explanations.

![AWS](https://img.shields.io/badge/AWS-AIF--C01-FF9900?style=flat&logo=amazon-aws)
![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=flat&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=flat&logo=flask)
![Gemini](https://img.shields.io/badge/Gemini-3.0%20Pro-4285F4?style=flat&logo=google)

## ✨ Features

### 📚 Complete Question Bank
- **224 AWS AI Practitioner exam questions**
- Single choice, multiple choice, and matching questions
- All questions with verified answers
- Progress tracking and scoring

### 🤖 AI-Powered Explanations
- **Gemini 3 Pro integration** for wrong answers
- Explains why your answer is incorrect
- Explains why the correct answer is right
- Provides key AWS concepts to remember
- **Smart caching** - explanations saved to avoid duplicate API calls

### 💾 Persistent Progress
- Answers saved to browser localStorage
- AI explanations cached locally
- Resume where you left off after page refresh
- No data loss between sessions

### 🎨 Clean, Responsive UI
- Two-panel layout for easy navigation
- Color-coded answers (green = correct, red = incorrect)
- Toggle AI explanations on/off
- Real-time progress and score tracking

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- Google Cloud account with Vertex AI enabled
- Google Cloud credentials configured

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "AWS AIF-C01 Prep"
   ```

2. **Set up Google Cloud credentials**
   ```bash
   # Authenticate with Google Cloud
   gcloud auth application-default login
   
   # Or set credentials file path
   export GOOGLE_APPLICATION_CREDENTIALS="/path/to/credentials.json"
   ```

3. **Configure environment variables**
   ```bash
   cd quiz-app
   cp .env.example .env
   # Edit .env and add your Google Cloud Project ID
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open in browser**
   ```
   http://127.0.0.1:5000
   ```

### Alternative: Quick Start Script

```bash
./START_QUIZ_APP.sh
```

## 📖 Usage Guide

### Answering Questions

1. **Browse Questions**: Click any question in the left panel
2. **Select Answer**: Click your answer choice
3. **Get Feedback**:
   - ✅ **Correct**: Question turns green, move to next
   - ❌ **Wrong**: Question turns red, AI explanation appears

### AI Explanations

- **First wrong answer**: Gemini 3 Pro generates explanation (API call)
- **Return to question**: Click "💡 Show AI Explanation" button (no API call)
- **Toggle**: Click button again to hide explanation

### Progress Tracking

- **Top bar** shows:
  - Questions answered / Total questions
  - Current score percentage
- **Question list** shows:
  - Green = answered correctly
  - Red = answered incorrectly
  - Yellow = currently viewing

## 🏗️ Architecture

### Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI Model**: Google Gemini 3 Pro Preview
- **Storage**: Browser localStorage
- **Data**: 224 questions from AWS AIF-C01 exam prep

### Project Structure

```
AWS AIF-C01 Prep/
├── quiz-app/
│   ├── app.py                 # Flask backend
│   ├── questions.json         # 224 questions with answers
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment template
│   ├── templates/
│   │   └── index.html        # Main page
│   └── static/
│       ├── style.css         # Styling
│       └── script.js         # Frontend logic
├── answers.csv               # Answer key
├── AIF-C01_Exam_Questions.txt # Source questions
├── START_QUIZ_APP.sh         # Quick start script
└── README.md                 # This file
```

### API Endpoints

- `GET /` - Main quiz page
- `GET /api/questions` - Get all questions
- `POST /api/explain` - Get AI explanation for wrong answer

## 🔧 Configuration

### Environment Variables

Create `quiz-app/.env` file:

```bash
GOOGLE_CLOUD_PROJECT=your-project-id
GOOGLE_CLOUD_LOCATION=global
GOOGLE_GENAI_USE_VERTEXAI=True
```

### Gemini 3 Pro Settings

- **Model**: `gemini-3-pro-preview`
- **Thinking Level**: `LOW` (fast responses, 2-3 seconds)
- **Location**: `global` (required for Gemini 3 Pro)

## 💰 Cost Optimization

### Smart Caching
- AI explanations cached in memory and localStorage
- No duplicate API calls for same question
- Significant cost savings on repeated questions

### Example Savings
- **Without caching**: Answer Q1 wrong twice = 2 API calls
- **With caching**: Answer Q1 wrong twice = 1 API call ✅

## 🔒 Security

### Pre-commit Hook
- Automatically checks for credentials before commit
- Prevents accidental exposure of API keys
- Scans for common secret patterns

### Best Practices
- Never commit `.env` files
- Use environment variables for credentials
- Keep `.gitignore` updated
- Use Google Cloud IAM for access control

## 🧪 Development

### Building Questions Database

```bash
# Parse questions and merge with answers
python temporary/clean_and_parse.py
```

### Testing

```bash
# Verify all questions loaded
python temporary/verify_questions.py

# Check for missing questions
python temporary/debug_questions.py
```

## 📊 Question Types

- **Single Choice** (majority): Select one correct answer
- **Multiple Choice**: Select 2-4 correct answers
- **Matching**: Match items or order steps

## 🎯 Study Tips

1. **Go through all 224 questions** systematically
2. **Focus on wrong answers** - read AI explanations carefully
3. **Review AWS service names** and use cases
4. **Understand concepts**, not just memorize
5. **Retake missed questions** until you get them right

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run security checks
5. Submit a pull request

## ⚠️ Disclaimer

**Educational Use Only**: This project is intended solely for personal study and exam preparation. The questions are derived from publicly available AWS certification prep materials.

**No Warranty**: This tool does not guarantee exam success. Always refer to official AWS documentation and training materials.

**Copyright**: AWS, Amazon Web Services, and related trademarks are property of Amazon.com, Inc. or its affiliates. This project is not affiliated with, endorsed by, or sponsored by Amazon.

**Responsible Use**: Users must provide their own Google Cloud credentials and are responsible for any API costs incurred.

## 📝 License

This project is for educational purposes only. Use at your own risk.

## 🙏 Acknowledgments

- AWS AI Practitioner exam prep materials
- Google Gemini 3 Pro for AI explanations
- Flask and Python community

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check existing documentation
- Review AWS AIF-C01 exam guide

## 🎓 Exam Resources

- [AWS AI Practitioner Certification](https://aws.amazon.com/certification/certified-ai-practitioner/)
- [AWS AI Services Documentation](https://docs.aws.amazon.com/ai-services/)
- [AWS Training and Certification](https://aws.amazon.com/training/)

---

**Good luck with your AWS AI Practitioner certification!** 🚀
