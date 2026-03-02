from datetime import datetime, timedelta
import math
from typing import List, Dict


def opportunity_series(symbol: str, points: int = 30) -> List[Dict[str, float]]:
    base = datetime.utcnow()
    out = []
    for i in range(points):
        t = base - timedelta(days=points - i)
        y = 100 + 10 * math.sin(i / 4.0) + 5 * math.cos(i / 7.0)
        out.append({"date": t.strftime("%Y-%m-%d"), "value": round(y, 2)})
    return out

