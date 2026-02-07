from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey
from .database import Base

class Match(Base):
    __tablename__ = "matches"
    id = Column(Integer, primary_key=True)
    name = Column(String)
    status = Column(String, default="OPEN")
    winning_team = Column(String, nullable=True)

class Bet(Base):
    __tablename__ = "bets"
    id = Column(Integer, primary_key=True)
    match_id = Column(Integer, ForeignKey("matches.id"))
    team = Column(String)
    amount = Column(Float)
