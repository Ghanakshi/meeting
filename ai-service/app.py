from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ✅ CREATE APP FIRST
app = FastAPI()

# ✅ CORS (mandatory for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Request model
class TextInput(BaseModel):
    text: str

# ✅ Profanity list (sample, expandable)
BAD_WORDS = [
# English
    "fuck", "fucking", "fucked", "fucker", "shit", "shitty", "bullshit",
    "bitch", "bitches", "asshole", "ass", "bastard", "idiot", "stupid",
    "moron", "jerk", "dumbass", "jackass", "prick", "twat", "douche",
    "douchebag", "scumbag", "slut", "whore", "hoe", "tramp", "skank",
    "dick", "dickhead", "cock", "cockhead", "pussy", "cunt",
    "motherfucker", "mf", "fuckface", "fuckoff", "fuckwit",
    "shithead", "shitbag", "shitshow", "crap", "craphead",
    "loser", "retard", "psycho", "nutjob", "pervert", "creep",
    "creepo", "weirdo", "trash", "garbage", "lowlife", "dirtbag",
    "pig", "filthy pig", "animal", "sicko", "nasty bastard",
    "bloody idiot", "bloody hell", "son of a bitch", "jerkoff",
    "asshat", "dipshit", "dumbfuck", "shitfaced", "fucked up",

    # Hindi / Hinglish (Roman)
    "chutiya", "chutiyapa", "chut", "chutad",
    "madarchod", "maa chud", "maa chodne wala",
    "behenchod", "behen ke lode",
    "bhosdike", "bhosdiwala", "bhosda",
    "loda", "lauda", "lund", "gaand", "gaandu",
    "gaandfaad", "harami", "kameena", "kamine",
    "saala", "saali", "randi", "randwa",
    "bhadwa", "bhand", "jhant", "jhantu",
    "kutte", "kutti", "suar", "gadha",
    "pagal", "bewakoof", "murkh", "nikamma",
    "nalayak", "lafanga", "awaara", "badmaash",
    "haramkhor", "haramzada", "gawar", "jahil",
    "behaya", "besharam", "ghatiya", "bakchod",
    "bakchodi", "fattu", "bhikhari", "kangal",
    "chillar", "faltu", "ghatiya insaan",
    "gandi soch", "dimaag kharab", "sadakchaap",
    "gutter mind", "insaan nahi janwar"
]

@app.get("/")
def root():
    return {"status": "AI service running"}

@app.post("/ai/analyze")
def analyze(data: TextInput):
    text = data.text.lower()
    found = [w for w in BAD_WORDS if w in text]

    return {
        "profanity_detected": len(found) > 0,
        "words": found
    }
