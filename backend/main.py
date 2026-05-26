from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from backend.compiler_pipeline import run_pipeline
from compiler.evaluation.evaluator import run_evaluation

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "AI App Compiler Running"
    }


@app.post("/compile")
def compile_app(data: dict):

    prompt = data.get("prompt", "")

    if len(prompt.strip().split()) < 4:
        return {
            "status": "needs_clarification",
            "message": "Prompt is too vague. Please specify app type, users, and core features.",
            "questions": [
                "What type of app do you want?",
                "Who are the users?",
                "What are the main features?"
            ],
            "logs": [
                "Failure Handling: Prompt was too vague",
                "System requested clarification instead of guessing"
            ],
            "metrics": {
                "latency_seconds": 0,
                "repair_count": 0,
                "validation_error_count": 0
            },
            "intent": {},
            "design": {},
            "db_schema": {},
            "api_schema": {},
            "ui_schema": {
                "pages": []
            },
            "auth_schema": {},
            "business_logic": {},
            "validation_errors": [],
            "execution": []
        }

    try:
        result = run_pipeline(prompt)
        return result

    except Exception as error:
        return {
            "status": "failed",
            "message": str(error),
            "logs": [
                "Unhandled backend error",
                str(error)
            ],
            "metrics": {
                "latency_seconds": 0,
                "repair_count": 0,
                "validation_error_count": 1
            },
            "intent": {},
            "design": {},
            "db_schema": {},
            "api_schema": {},
            "ui_schema": {
                "pages": []
            },
            "auth_schema": {},
            "business_logic": {},
            "validation_errors": [
                str(error)
            ],
            "execution": []
        }


@app.get("/evaluate")
def evaluate_system():
    result = run_evaluation()
    return result