# 📤 GitHub Push Guide

Complete guide to safely push this project to GitHub.

## ✅ Pre-Push Checklist

### Security Checks

- [x] `.gitignore` file created
- [x] Pre-commit hook installed and executable
- [x] Hardcoded credentials removed from code
- [x] `.env.example` created (no real values)
- [x] `.env` added to `.gitignore`
- [x] Sensitive files excluded

### Documentation

- [x] README.md created
- [x] SETUP.md created
- [x] UPDATES.md created
- [x] Code comments added
- [x] Usage instructions clear

### Application

- [x] All 224 questions loaded
- [x] AI explanations working
- [x] Caching implemented
- [x] App tested and running

## 🚀 Push to GitHub

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `aws-aif-c01-quiz-prep` (or your choice)
3. Description: "Interactive AWS AI Practitioner exam prep with AI-powered explanations"
4. **Keep it Private** (contains exam materials)
5. **Do NOT** initialize with README (we have one)
6. Click "Create repository"

### Step 2: Initialize Local Git

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# First commit (pre-commit hook will run automatically)
git commit -m "Initial commit: AWS AIF-C01 Quiz Prep Application

Features:
- 224 AWS AI Practitioner exam questions
- Gemini 3 Pro AI explanations
- Smart caching to reduce API costs
- Progress tracking and scoring
- Responsive UI with localStorage persistence"
```

### Step 3: Connect to GitHub

```bash
# Add remote (replace with your GitHub username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/aws-aif-c01-quiz-prep.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## 🔒 Security Features

### Pre-Commit Hook

The pre-commit hook automatically:
- ✅ Scans for API keys and credentials
- ✅ Checks for hardcoded project IDs
- ✅ Prevents accidental credential exposure
- ✅ Blocks commit if issues found

### Test the Hook

```bash
# This should be BLOCKED by the hook
echo "GOOGLE_CLOUD_PROJECT=real-project-id" >> test.txt
git add test.txt
git commit -m "test"

# Expected output: "COMMIT BLOCKED: Sensitive data detected!"

# Clean up
rm test.txt
git reset
```

## 📝 Environment Setup for Others

When someone clones your repo, they need to:

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/aws-aif-c01-quiz-prep.git
   cd aws-aif-c01-quiz-prep
   ```

2. **Set up Google Cloud**
   ```bash
   gcloud auth application-default login
   ```

3. **Configure environment**
   ```bash
   cd quiz-app
   cp .env.example .env
   # Edit .env with their project ID
   ```

4. **Install and run**
   ```bash
   pip install -r requirements.txt
   python app.py
   ```

## 🎯 Repository Settings

### Recommended Settings

1. **Branch Protection** (Settings → Branches)
   - Require pull request reviews
   - Require status checks to pass
   - Include administrators

2. **Security** (Settings → Security)
   - Enable Dependabot alerts
   - Enable secret scanning
   - Enable code scanning

3. **Secrets** (Settings → Secrets)
   - Add `GOOGLE_CLOUD_PROJECT` for GitHub Actions (if needed)

## 📋 .gitignore Coverage

The `.gitignore` file excludes:

```
✅ Python cache files (__pycache__, *.pyc)
✅ Environment files (.env, .env.local)
✅ Credentials (*.key, *.pem, credentials.json)
✅ IDE files (.vscode/, .idea/)
✅ Temporary files (temporary/, temp/)
✅ PDF files (exam materials)
✅ OS files (.DS_Store, Thumbs.db)
```

## 🔄 Updating the Repository

### Making Changes

```bash
# Make your changes
# ...

# Stage changes
git add .

# Commit (pre-commit hook runs automatically)
git commit -m "Description of changes"

# Push to GitHub
git push
```

### If Pre-Commit Hook Blocks

```bash
# Review the blocked content
# Remove sensitive data
# Try commit again

# Only bypass if absolutely necessary (NOT RECOMMENDED)
git commit --no-verify -m "message"
```

## 🌟 Repository Description

Use this for your GitHub repo description:

```
Interactive quiz application for AWS AI Practitioner (AIF-C01) exam preparation. 
Features 224 questions with AI-powered explanations using Google Gemini 3 Pro, 
smart caching, progress tracking, and persistent storage.
```

### Topics/Tags

Add these topics to your repo:
- `aws`
- `aws-certification`
- `aif-c01`
- `ai-practitioner`
- `quiz-app`
- `gemini`
- `flask`
- `python`
- `exam-prep`
- `study-tool`

## 📄 License

Consider adding a license file. For educational projects:

```bash
# MIT License (permissive)
# or
# GPL-3.0 (copyleft)
# or
# "All Rights Reserved" (private use only)
```

## ⚠️ Important Notes

1. **Keep Repository Private** - Contains exam materials
2. **Don't Share .env** - Each user needs their own Google Cloud project
3. **Monitor API Usage** - Gemini 3 Pro API calls cost money
4. **Update Dependencies** - Keep Flask and google-genai up to date

## 🎓 After Pushing

1. ✅ Verify all files uploaded correctly
2. ✅ Check README displays properly
3. ✅ Test clone and setup process
4. ✅ Share with study group (if private repo)
5. ✅ Star your own repo! ⭐

## 🆘 Troubleshooting

### "Permission denied"
```bash
# Use SSH instead of HTTPS
git remote set-url origin git@github.com:YOUR_USERNAME/REPO.git
```

### "Pre-commit hook failed"
```bash
# Check what was detected
cat .git/hooks/pre-commit

# Review and remove sensitive data
# Try commit again
```

### "Large files rejected"
```bash
# GitHub has 100MB file limit
# Check file sizes
find . -type f -size +50M

# Add large files to .gitignore
```

---

**Ready to push? Run the commands in Step 2 and Step 3!** 🚀
