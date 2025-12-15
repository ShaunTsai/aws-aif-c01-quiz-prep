# 📝 How to Add Your Own Questions

This quiz app is a **framework** - you need to provide your own questions and answers.

## Quick Start

### Option 1: Use the Example File

```bash
cd quiz-app
cp questions.json.example questions.json
# Edit questions.json with your questions
python app.py
```

### Option 2: Create From Scratch

Create `quiz-app/questions.json` with this format:

```json
[
  {
    "id": 1,
    "question": "Your question text here?",
    "options": {
      "A": "First option",
      "B": "Second option",
      "C": "Third option",
      "D": "Fourth option"
    },
    "correct_answer": "A",
    "type": "single"
  }
]
```

## Question Format

### Required Fields

- **id** (number): Unique question number
- **question** (string): The question text
- **options** (object): Answer choices (A, B, C, D, E)
- **correct_answer** (string): The correct answer(s)
- **type** (string): Question type

### Question Types

#### Single Choice
```json
{
  "type": "single",
  "correct_answer": "B"
}
```

#### Multiple Choice
```json
{
  "type": "multiple",
  "correct_answer": "A, C"
}
```

#### Matching/Fill-in
```json
{
  "type": "matching",
  "correct_answer": "Context windows, Latency, Concurrency"
}
```

## 📚 Where to Get Questions

### For AWS AIF-C01 Exam

1. **Official AWS Resources**
   - AWS Skill Builder practice exams
   - AWS official sample questions
   - AWS whitepapers and documentation

2. **Study Materials**
   - Your own notes from courses
   - Practice test providers (legally purchased)
   - Study group shared questions

3. **Create Your Own**
   - Based on AWS documentation
   - From AWS service FAQs
   - From AWS blog posts

## 🔧 Converting Questions

### From Text File

If you have questions in a text file:

```bash
# Use the provided parser script
python temporary/clean_and_parse.py
```

Your text file should be formatted like:
```
1. Question text here?
A. Option A
B. Option B
C. Option C
D. Option D
答案: B

2. Next question?
...
```

### From CSV File

If you have answers in CSV:
```csv
1,B
2,A, C
3,D
```

The parser will merge them automatically.

## ✅ Validation

After creating your questions file, verify it:

```bash
python temporary/verify_questions.py
```

This checks:
- ✅ Valid JSON format
- ✅ All required fields present
- ✅ Question IDs are unique
- ✅ Options are properly formatted

## 📊 Question Statistics

Your questions file should contain:
- Minimum: 10 questions (for meaningful practice)
- Recommended: 50-100 questions
- Maximum: No limit (app handles any size)

## 🎯 Best Practices

### Writing Good Questions

1. **Clear and Concise**: Avoid ambiguous wording
2. **Realistic Options**: Make distractors plausible
3. **Single Concept**: Test one concept per question
4. **Proper Difficulty**: Mix easy, medium, hard questions

### Organizing Questions

```json
[
  {
    "id": 1,
    "question": "...",
    "category": "AI Services",
    "difficulty": "easy"
  }
]
```

You can add custom fields like `category` and `difficulty` for your own tracking.

## 🔒 Legal Considerations

### ⚠️ Important

- **Do NOT** copy questions from copyrighted sources
- **Do NOT** share actual exam questions
- **Do** create your own questions based on public documentation
- **Do** use officially released sample questions
- **Do** respect intellectual property rights

### Safe Sources

✅ AWS official documentation
✅ AWS whitepapers
✅ AWS blog posts
✅ Your own study notes
✅ Legally purchased practice tests (for personal use)

❌ Actual exam questions (NDA violation)
❌ Copyrighted test banks
❌ Shared "brain dumps"

## 🛠️ Troubleshooting

### "questions.json not found"

```bash
cd quiz-app
cp questions.json.example questions.json
```

### "Invalid JSON format"

Validate your JSON:
```bash
python -m json.tool questions.json
```

### "Questions not loading"

Check the browser console (F12) for errors.

## 📖 Example: Complete Question

```json
{
  "id": 42,
  "question": "A company wants to use a large language model (LLM) to generate product descriptions. Which AWS service should they use?",
  "options": {
    "A": "Amazon SageMaker",
    "B": "Amazon Bedrock",
    "C": "Amazon Comprehend",
    "D": "Amazon Rekognition"
  },
  "correct_answer": "B",
  "type": "single",
  "explanation": "Amazon Bedrock provides access to foundation models including LLMs for text generation tasks.",
  "category": "AI Services",
  "difficulty": "medium",
  "reference": "https://aws.amazon.com/bedrock/"
}
```

Note: `explanation`, `category`, `difficulty`, and `reference` are optional fields.

## 🚀 Ready to Start

1. Create your `questions.json` file
2. Add at least 10 questions
3. Run `python app.py`
4. Start studying!

---

**Need help?** Open an issue on GitHub or check the main README.md
