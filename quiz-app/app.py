#!/usr/bin/env python3
"""
AWS AIF-C01 Quiz Prep Application
Flask backend with Gemini 3 Pro integration for AI explanations
"""
import os
import json
from flask import Flask, render_template, request, jsonify
from google import genai
from google.genai import types

app = Flask(__name__)

# Load questions
with open('questions.json', 'r', encoding='utf-8') as f:
    QUESTIONS = json.load(f)

# Initialize Gemini 3 Pro client
# Set environment variables (can be overridden by .env file or system env vars)
if "GOOGLE_CLOUD_PROJECT" not in os.environ:
    raise ValueError("GOOGLE_CLOUD_PROJECT environment variable must be set")

os.environ.setdefault("GOOGLE_CLOUD_LOCATION", "global")
os.environ.setdefault("GOOGLE_GENAI_USE_VERTEXAI", "True")

client = genai.Client()

@app.route('/')
def index():
    """Render the main quiz page."""
    return render_template('index.html', total_questions=len(QUESTIONS))

@app.route('/api/questions')
def get_questions():
    """Get all questions."""
    return jsonify(QUESTIONS)

@app.route('/api/explain', methods=['POST'])
def explain_answer():
    """Get AI explanation for wrong answer using Gemini 3 Pro."""
    data = request.json
    question_id = data.get('question_id')
    user_answer = data.get('user_answer')
    
    # Find the question
    question = next((q for q in QUESTIONS if q['id'] == question_id), None)
    if not question:
        return jsonify({'error': 'Question not found'}), 404
    
    # Build prompt for Gemini
    prompt = f"""You are an AWS AI Practitioner exam tutor. A student answered a question incorrectly.

Question: {question['question']}

Options:
"""
    for opt_key, opt_val in question['options'].items():
        prompt += f"{opt_key}. {opt_val}\n"
    
    prompt += f"""
Student's Answer: {user_answer}
Correct Answer: {question['correct_answer']}

Please explain:
1. Why the student's answer ({user_answer}) is incorrect
2. Why the correct answer ({question['correct_answer']}) is right
3. Key AWS concepts to remember

Keep the explanation concise and educational."""
    
    try:
        # Call Gemini 3 Pro with LOW thinking level for fast response
        response = client.models.generate_content(
            model="gemini-3-pro-preview",
            contents=prompt,
            config=types.GenerateContentConfig(
                thinking_config=types.ThinkingConfig(
                    thinking_level=types.ThinkingLevel.LOW
                )
            )
        )
        
        explanation = response.text
        
        return jsonify({
            'explanation': explanation,
            'correct_answer': question['correct_answer']
        })
    
    except Exception as e:
        return jsonify({
            'error': f'Failed to generate explanation: {str(e)}',
            'correct_answer': question['correct_answer']
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
