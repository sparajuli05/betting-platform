from fastapi import FastAPI, WebSocket
from .database import Base, engine, SessionLocal
from .models import Match, Bet
from .odds import calculate_odds
from .websocket import stream_odds

Base.metadata.create_all(engine)
app = FastAPI()

@app.get("/matches")
def matches():
    db = SessionLocal()
    return db.query(Match).all()

@app.post("/match")
def create_match(name: str):
    db = SessionLocal()
    m = Match(name=name)
    db.add(m)
    db.commit()
    return m

@app.post("/bet")
def place_bet(match_id: int, team: str, amount: float):
    db = SessionLocal()
    bet = Bet(match_id=match_id, team=team, amount=amount)
    db.add(bet)
    db.commit()
    return {"message": "Bet placed"}

@app.websocket("/ws/odds/{match_id}")
async def odds_ws(ws: WebSocket, match_id: int):
    db = SessionLocal()
    await stream_odds(ws, lambda: calculate_odds(
        db.query(Bet).filter(Bet.match_id == match_id).all()
    ))
