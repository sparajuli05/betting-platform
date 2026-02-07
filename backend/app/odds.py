ADMIN_FEE = 0.20

def calculate_odds(bets):
    total_pool = sum(b.amount for b in bets)
    admin_fee = total_pool * ADMIN_FEE
    winning_pool = total_pool - admin_fee

    by_team = {}
    for b in bets:
        by_team[b.team] = by_team.get(b.team, 0) + b.amount

    odds = {
        team: round(winning_pool / amt, 2)
        for team, amt in by_team.items()
    }

    return {
        "total_pool": total_pool,
        "admin_fee": admin_fee,
        "winning_pool": winning_pool,
        "odds": odds
    }
