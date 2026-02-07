from pydantic import BaseModel
from typing import Dict

class BetRequest(BaseModel):
    match_id: int
    team: str
    amount: float

class Match(BaseModel):
    id: int
    name: str
    status: str

class OddsResponse(BaseModel):
    total_pool: float
    admin_fee: float
    winning_pool: float
    odds: Dict[str, float]
