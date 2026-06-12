"""Load Dynasty Dealer values into pandas. No API key needed.

pip install requests pandas
"""

import pandas as pd
import requests

API = "https://www.dynastydealer.com/api/player-values"

# Dynasty values (players + picks)
data = requests.get(API, timeout=30).json()
df = pd.DataFrame(data["players"])
print(df[["name", "position", "team", "current_value", "age"]].head(20))

# Redraft values instead (single-season model, includes projections):
redraft = requests.get(API, params={"format": "redraft", "scoring": "ppr"}, timeout=30).json()
rd = pd.DataFrame(redraft["players"])
print(rd[["name", "position", "current_value", "proj_pts_ppr"]].head(20))

# Attribution: display "Values by Dynasty Dealer" with a link to
# https://www.dynastydealer.com wherever these values are shown.
