from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from model import StartupApplication, SessionLocal
from schema import StartupCreate 

app = FastAPI(title="FSV Capital Startup Funding API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def calculate_deal_score(stage: str, industry: str) -> int:
    score = 50
    stage = stage.lower()
    if stage in ["early revenue", "growth stage", "scaling"]:
        score += 20
    if industry in ["DeepTech", "Fintech", "AI", "Blockchain"]:
        score += 15
    return min(score, 100)

@app.post("/api/apply")
def submit_application(app_data: StartupCreate, db: Session = Depends(get_db)):
    try:
        score = calculate_deal_score(app_data.current_stage, app_data.industry)
        app_data_dict = app_data.model_dump() 
        for key, value in app_data_dict.items():
            if value is not None and not isinstance(value, (str, int, float, bool, list, dict)):
                app_data_dict[key] = str(value)

        new_app = StartupApplication(
            **app_data_dict,
            deal_score=score  
        )
        
        db.add(new_app)
        db.commit()
        db.refresh(new_app)
        
        return {
            "status": "success", 
            "message": "Application submitted successfully", 
            "deal_score": score, 
            "application_id": new_app.id
        }

    except IntegrityError as e:
        db.rollback() 
        print(f"Database Integrity Error: {e}") 
        raise HTTPException(
            status_code=400, 
            detail="A database error occurred. This email or startup may already be registered."
        )
    except Exception as e:
        db.rollback()
        print(f"General Error: {e}")
        raise HTTPException(status_code=500, detail="An internal server error occurred.")
