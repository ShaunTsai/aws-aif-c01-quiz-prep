# 🔧 Setup Guide

Complete setup instructions for the AWS AIF-C01 Quiz Prep Application.

## Prerequisites

### Required
- Python 3.8 or higher
- pip (Python package manager)
- Google Cloud account
- Git

### Google Cloud Setup

1. **Create a Google Cloud Project**
   ```bash
   gcloud projects create your-project-id
   gcloud config set project your-project-id
   ```

2. **Enable Vertex AI API**
   ```bash
   gcloud services enable aiplatform.googleapis.com
   ```

3. **Authenticate**
   ```bash
   gcloud auth application-default login
   ```

## Installation Steps

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd "AWS AIF-C01 Prep"
```

### 2. Configure Environment

```bash
cd quiz-app
cp .env.example .env
```

Edit `.env` file:
```bash
GOOGLE_CLOUD_PROJECT=your-actual-project-id
GOOGLE_CLOUD_LOCATION=global
GOOGLE_GENAI_USE_VERTEXAI=True
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

Or use the quick start script:
```bash
./START_QUIZ_APP.sh
```

### 4. Verify Setup

```bash
python temporary/verify_questions.py
```

Should output:
```
Total questions loaded: 224
✅ All questions verified
```

## Running the Application

### Method 1: Direct Python

```bash
cd quiz-app
python app.py
```

### Method 2: Quick Start Script

```bash
./START_QUIZ_APP.sh
```

### Method 3: With Environment Variables

```bash
export GOOGLE_CLOUD_PROJECT=your-project-id
cd quiz-app
python app.py
```

## Troubleshooting

### Issue: "GOOGLE_CLOUD_PROJECT environment variable must be set"

**Solution**: Set the environment variable
```bash
export GOOGLE_CLOUD_PROJECT=your-project-id
```

Or create `.env` file in `quiz-app/` directory.

### Issue: "Failed to authenticate"

**Solution**: Run authentication
```bash
gcloud auth application-default login
```

### Issue: "Module not found"

**Solution**: Install dependencies
```bash
pip install -r quiz-app/requirements.txt
```

### Issue: "Port 5000 already in use"

**Solution**: Change port in `quiz-app/app.py`
```python
app.run(debug=True, host='127.0.0.1', port=5001)
```

### Issue: "Questions not loading"

**Solution**: Rebuild questions database
```bash
python temporary/clean_and_parse.py
```

## Security Checklist

Before pushing to GitHub:

- [ ] `.env` file is in `.gitignore`
- [ ] No hardcoded credentials in code
- [ ] Pre-commit hook is executable
- [ ] `.env.example` has no real values
- [ ] Test pre-commit hook works

Test security:
```bash
# This should be blocked by pre-commit hook
echo "GOOGLE_CLOUD_PROJECT=real-project" >> test.txt
git add test.txt
git commit -m "test"  # Should fail
rm test.txt
```

## Development Setup

### Enable Debug Mode

Already enabled in `app.py`:
```python
app.run(debug=True, host='127.0.0.1', port=5000)
```

### Watch for Changes

Flask debug mode auto-reloads on file changes.

### Clear Browser Cache

If questions don't update:
1. Open browser DevTools (F12)
2. Application → Local Storage
3. Clear `userAnswers` and `aiExplanations`

## Production Deployment

### Option 1: Google Cloud Run

```bash
# Build container
gcloud builds submit --tag gcr.io/PROJECT_ID/quiz-app

# Deploy
gcloud run deploy quiz-app \
  --image gcr.io/PROJECT_ID/quiz-app \
  --platform managed \
  --region us-central1 \
  --set-env-vars GOOGLE_CLOUD_PROJECT=PROJECT_ID
```

### Option 2: Google App Engine

Create `app.yaml`:
```yaml
runtime: python39
entrypoint: gunicorn -b :$PORT app:app

env_variables:
  GOOGLE_CLOUD_PROJECT: "your-project-id"
```

Deploy:
```bash
gcloud app deploy
```

### Option 3: Traditional Server

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## Next Steps

1. ✅ Complete setup
2. ✅ Run the app
3. ✅ Answer some questions
4. ✅ Test AI explanations
5. ✅ Review your progress
6. 🎓 Pass the AWS AIF-C01 exam!

## Support

- Check README.md for usage guide
- Review UPDATES.md for recent changes
- Open GitHub issue for bugs
