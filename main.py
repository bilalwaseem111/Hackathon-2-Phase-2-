from fastapi import FastAPI, Depends, HTTPException, Header # type: ignore
from sqlmodel import Session, SQLModel, create_engine, select # type: ignore
from models import Task, TaskCreate
import jwt # type: ignore

app = FastAPI()

# This is your "Shared Secret" - No external API key needed
SECRET_KEY = "my_super_secret_key_123" 
engine = create_engine("sqlite:///database.db") # Local DB for now

def get_session():
    with Session(engine) as session:
        yield session

# This verifies the user WITHOUT an external service
def get_current_user(authorization: str = Header(...)):
    try:
        token = authorization.split(" ")[1]
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return payload["sub"] # Returns the user_id
    except:
        raise HTTPException(status_code=401, detail="Unauthorized")

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

@app.get("/api/tasks")
def get_tasks(user_id: str = Depends(get_current_user), session: Session = Depends(get_session)):
    return session.exec(select(Task).where(Task.user_id == user_id)).all()

@app.post("/api/tasks")
def create_task(task: TaskCreate, user_id: str = Depends(get_current_user), session: Session = Depends(get_session)):
    db_task = Task.from_orm(task, update={"user_id": user_id})
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task