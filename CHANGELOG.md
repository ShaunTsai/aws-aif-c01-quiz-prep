# Changelog

## [2.0.0] - 2024-12-14 - Public Release

### 🔄 Major Changes - Converted to Generic Framework

**Breaking Changes:**
- Removed all exam questions and answers from repository
- Users must now provide their own questions

### ✅ Added
- `questions.json.example` - Sample question format
- `HOW_TO_ADD_QUESTIONS.md` - Comprehensive guide for adding questions
- Legal disclaimer about user-provided content
- `.gitignore` rules to exclude user questions

### 🗑️ Removed
- `AIF-C01_Exam_Questions.txt` - Exam questions removed
- `answers.csv` - Answer key removed
- `answers.md` - Answers removed
- `quiz-app/questions.json` - Questions database removed

### 📝 Changed
- README.md - Updated to reflect framework nature
- Repository description - Now a "quiz framework" not "exam prep"
- Disclaimer - Clarified user responsibility for content

### 🎯 Why This Change?

**Legal Protection:**
- Avoids copyright issues with exam content
- Removes liability for distributing proprietary questions
- Complies with certification exam NDAs

**Flexibility:**
- Users can add ANY questions (not just AWS)
- Customizable for different exams/topics
- More valuable as an open-source tool

**Community:**
- Safe to share publicly
- Encourages proper use of study materials
- Promotes ethical exam preparation

## [1.0.0] - 2024-12-14 - Initial Private Release

### ✅ Added
- Complete quiz application with Flask backend
- Gemini 3 Pro AI integration for explanations
- Smart caching system
- Progress tracking and scoring
- localStorage persistence
- 224 AWS AIF-C01 questions (removed in v2.0.0)
- Pre-commit security hook
- Comprehensive documentation

### 🎨 Features
- Two-panel responsive UI
- Color-coded question status
- Toggle AI explanations
- Real-time score calculation
- Question type support (single, multiple, matching)

---

## Migration Guide (v1.0 → v2.0)

If you cloned the repository before this change:

### Keep Your Questions (Recommended)

```bash
# Backup your questions before pulling
cp quiz-app/questions.json quiz-app/questions.json.backup

# Pull latest changes
git pull origin main

# Restore your questions
cp quiz-app/questions.json.backup quiz-app/questions.json
```

### Start Fresh

```bash
# Pull latest changes
git pull origin main

# Copy example and add your questions
cd quiz-app
cp questions.json.example questions.json
# Edit questions.json with your content
```

---

## Future Plans

- [ ] Question import from CSV
- [ ] Question export functionality
- [ ] Category/tag system
- [ ] Difficulty ratings
- [ ] Study mode (untimed)
- [ ] Exam mode (timed)
- [ ] Performance analytics
- [ ] Mobile app version
