# QuizMaster – General Knowledge Quiz App

## Project Description

QuizMaster is a full-stack General Knowledge Quiz Application developed as part of the Microtech Africa (MTA) Project 1000 Capstone Project 2026.

The application allows users to participate in a general knowledge quiz by answering multiple-choice questions, submitting their answers, viewing their scores, and checking the leaderboard.

The project combines frontend and backend technologies to create a functional web application.

## Features

- User can enter their name to start a quiz.
- Displays multiple-choice general knowledge questions.
- Allows users to select answers.
- Submits answers for scoring.
- Displays the user's quiz results.
- Includes a leaderboard to display top scores.
- Connects the frontend to a live Flask API.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Python
- Flask
- Flask-CORS
- Gunicorn

**Tools and Deployment**
- Git
- GitHub
- Render

## Project Links

**GitHub Repository:**  
https://github.com/vickypearl77/quizMaster

**Live Frontend:**  
https://quizmaster-1-tmu4.onrender.com

**Backend API:**  
https://quizmaster-ujzt.onrender.com

**Questions API Endpoint:**  
https://quizmaster-ujzt.onrender.com/api/questions

## Project Structure

```text
QuizMaster/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
└── .gitignore
```

## How to Run the Project Locally

1. Clone the GitHub repository:

```bash
git clone https://github.com/vickypearl77/quizMaster.git
```

2. Enter the project folder:

```bash
cd quizMaster
```

3. Navigate to the backend folder:

```bash
cd backend
```

4. Install the required dependencies:

```bash
pip install -r requirements.txt
```

5. Start the Flask application:

```bash
python app.py
```

6. Open the frontend `index.html` file in a browser.

**Note:** The frontend API configuration should point to the running backend server when testing locally.

## Learning Experience

Building QuizMaster gave me practical experience in full-stack web development. I learned how to structure a project, create a frontend, develop a backend API using Flask, connect frontend and backend components, work with Git and GitHub, debug errors, and deploy an application using Render.

I also improved my problem-solving skills by working through challenges during development.

## Author

**Name:** Iredia Victory Eseosa

**Program:** MTA Full-Stack Web Development

**Project:** Project 1000 Capstone Project 2026

---

*Developed as part of the Microtech Africa Project 1000 Capstone Project.*