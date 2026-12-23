
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

# Quiz questions
questions = [
    {
        "id": 1,
        "question": "What is the capital of Nigeria?",
        "options": ["Lagos", "Abuja", "Kano", "Ibadan"],
        "correct_answer": "Abuja"
    },
    {
        "id": 2,
        "question": "Which planet is known as the Red Planet?",
        "options": ["Earth", "Venus", "Mars", "Jupiter"],
        "correct_answer": "Mars"
    },
    {
        "id": 3,
        "question": "How many days are in a leap year?",
        "options": ["365", "366", "364", "360"],
        "correct_answer": "366"
    },
    {
        "id": 4,
        "question": "Who wrote Romeo and Juliet?",
        "options": ["Charles Dickens", "William Shakespeare", "Chinua Achebe", "Wole Soyinka"],
        "correct_answer": "William Shakespeare"
    },
    {
        "id": 5,
        "question": "What is the largest ocean in the world?",
        "options": ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        "correct_answer": "Pacific Ocean"
    },
    {
        "id": 6,
        "question": "Which gas do plants absorb from the atmosphere?",
        "options": ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        "correct_answer": "Carbon dioxide"
    },
    {
        "id": 7,
        "question": "How many continents are there?",
        "options": ["Five", "Six", "Seven", "Eight"],
        "correct_answer": "Seven"
    },
    {
        "id": 8,
        "question": "What is the chemical symbol for water?",
        "options": ["CO2", "H2O", "O2", "NaCl"],
        "correct_answer": "H2O"
    },
    {
        "id": 9,
        "question": "Which animal is known as the King of the Jungle?",
        "options": ["Elephant", "Tiger", "Lion", "Leopard"],
        "correct_answer": "Lion"
    },
    {
        "id": 10,
        "question": "How many sides does a triangle have?",
        "options": ["Two", "Three", "Four", "Five"],
        "correct_answer": "Three"
    }
]

# Store player scores
leaderboard = []

# GET all quiz questions
@app.route("/api/questions", methods=["GET"])
def get_questions():
    public_questions = []

    for question in questions:
        public_questions.append({
            "id": question["id"],
            "question": question["question"],
            "options": question["options"]
        })

    return jsonify(public_questions), 200

# POST submitted answers
@app.route("/api/submit", methods=["POST"])
def submit_quiz():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Please submit valid JSON data."}), 400

    name = data.get("name")
    answers = data.get("answers")

    if not isinstance(name, str) or not name.strip():
        return jsonify({"error": "Player name is required."}), 400

    name = name.strip()

    if len(name) > 30:
        return jsonify({"error": "Player name must not exceed 30 characters."}), 400

    if not isinstance(answers, list):
        return jsonify({"error": "Answers must be provided as a list."}), 400

    if len(answers) != len(questions):
        return jsonify({"error": "Please answer all 10 questions."}), 400

    submitted_ids = []

    for answer in answers:
        if not isinstance(answer, dict):
            return jsonify({"error": "Each answer must contain a question ID and an answer."}), 400

        question_id = answer.get("question_id")
        chosen_answer = answer.get("answer")

        matching_question = next(
            (q for q in questions if q["id"] == question_id),
            None
        )

        if matching_question is None:
            return jsonify({"error": "An unknown question ID was submitted."}), 400

        if question_id in submitted_ids:
            return jsonify({"error": "A question was answered more than once."}), 400

        if chosen_answer not in matching_question["options"]:
            return jsonify({"error": "One of your selected answers is invalid."}), 400

        submitted_ids.append(question_id)

    score = 0
    results = []

    for answer in answers:
        question = next(
            q for q in questions if q["id"] == answer["question_id"]
        )

        is_correct = answer["answer"] == question["correct_answer"]

        if is_correct:
            score += 1

        results.append({
            "question_id": question["id"],
            "question": question["question"],
            "your_answer": answer["answer"],
            "correct_answer": question["correct_answer"],
            "is_correct": is_correct
        })

    leaderboard.append({
        "name": name,
        "score": score
    })

    return jsonify({
        "message": "Quiz submitted successfully.",
        "name": name,
        "score": score,
        "total_questions": len(questions),
        "results": results
    }), 201

# GET top five leaderboard scores
@app.route("/api/leaderboard", methods=["GET"])
def get_leaderboard():
    sorted_scores = sorted(
        leaderboard,
        key=lambda player: player["score"],
        reverse=True
    )

    return jsonify(sorted_scores[:5]), 200

if __name__ == "__main__":
    app.run(debug=True)