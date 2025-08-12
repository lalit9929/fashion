from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
import random


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ---------------------------------
# Models
# ---------------------------------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class Product(BaseModel):
    id: str
    name: str
    category: str
    price: float
    rating: float
    images: List[str]
    description: str
    inventory: int
    tags: List[str]
    created_at: datetime

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


# ---------------------------------
# Helpers
# ---------------------------------

def to_product(doc: Dict[str, Any]) -> Product:
    # Mongo documents may have _id; ensure mapping to our schema
    return Product(
        id=doc.get("id"),
        name=doc.get("name"),
        category=doc.get("category"),
        price=float(doc.get("price", 0)),
        rating=float(doc.get("rating", 0)),
        images=list(doc.get("images", [])),
        description=doc.get("description", ""),
        inventory=int(doc.get("inventory", 0)),
        tags=list(doc.get("tags", [])),
        created_at=doc.get("created_at", datetime.utcnow()),
    )

async def ensure_indexes():
    # Helpful indexes for search
    await db.products.create_index("id", unique=True)
    await db.products.create_index("category")
    await db.products.create_index("price")
    # Basic text-like search via regex is fine; optional compound index
    await db.products.create_index([("name", 1), ("description", 1)])

async def seed_products_if_empty():
    count = await db.products.count_documents({})
    if count > 0:
        return

    categories = ["Electronics", "Apparel", "Home & Decor"]
    img_map = {
        "Electronics": [
            "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&auto=format&fit=crop&w=1000",
        ],
        "Apparel": [
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&auto=format&fit=crop&w=1000",
        ],
        "Home & Decor": [
            "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&auto=format&fit=crop&w=1000",
            "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&auto=format&fit=crop&w=1000",
        ],
    }
    names_by_cat = {
        "Electronics": [
            "Aurora Wireless Headphones",
            "PulseFit Smartwatch",
            "Nebula Bluetooth Speaker",
            "Orbit USB-C Hub",
            "Volt Power Bank",
            "Lumen LED Desk Lamp",
            "Atlas Mechanical Keyboard",
            "Nova 4K Action Cam",
        ],
        "Apparel": [
            "Luxe Cotton Tee",
            "Aero Performance Hoodie",
            "Sculpt Denim Jacket",
            "Flow Joggers",
            "Terra Canvas Tote",
            "Stride Running Shorts",
            "Breeze Linen Shirt",
            "Halo Baseball Cap",
        ],
        "Home & Decor": [
            "Forma Ceramic Vase",
            "Calm Soy Candle",
            "Drift Woven Throw",
            "Arc Table Clock",
            "Nest Storage Baskets",
            "Quartz Wall Art",
            "Echo Plant Pot",
            "Slate Coaster Set",
        ],
    }

    docs = []
    random.seed(42)
    for cat in categories:
        names = names_by_cat[cat]
        imgs = img_map[cat]
        for i in range(8):
            pid = str(uuid.uuid4())
            base_max = 399 if cat == "Electronics" else 129
            base_min = 49 if cat == "Electronics" else 12
            price = round(random.random() * base_max + base_min, 2)
            rating = round((random.randint(12, 20) / 4), 1)  # 3.0 - 5.0 approx
            images = [f"{src}&ixid={pid}{idx}" for idx, src in enumerate(imgs)]
            docs.append({
                "_id": pid,  # use pid as _id for faster lookup; still store id field
                "id": pid,
                "name": names[i % len(names)],
                "category": cat,
                "price": price,
                "rating": rating,
                "images": images,
                "description": "Premium quality with a modern, minimalist aesthetic. Designed for everyday use with durable materials and a clean silhouette.",
                "inventory": random.randint(5, 35),
                "tags": [cat.split(" ")[0], "New", "Trending"],
                "created_at": datetime.utcnow(),
            })
    if docs:
        await db.products.insert_many(docs)


# ---------------------------------
# Routes
# ---------------------------------
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

# Status routes (existing demo)
@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    await db.status_checks.insert_one(status_obj.model_dump())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**sc) for sc in status_checks]

# New: Catalog
@api_router.get("/categories")
async def get_categories():
    cats = await db.products.distinct("category")
    cats = sorted(list(set(cats)))
    return {"categories": cats}

@api_router.get("/products")
async def list_products(
    q: Optional[str] = Query(None),
    category: Optional[str] = Query("All"),
    min_price: float = Query(0),
    max_price: float = Query(10000),
    limit: int = Query(24, ge=1, le=50),
    offset: int = Query(0, ge=0),
):
    query: Dict[str, Any] = {"price": {"$gte": float(min_price), "$lte": float(max_price)}}
    if q:
        regex = {"$regex": q, "$options": "i"}
        query["$or"] = [{"name": regex}, {"description": regex}]
    if category and category != "All":
        query["category"] = category

    total = await db.products.count_documents(query)
    cursor = db.products.find(query, {"_id": 0}).skip(offset).limit(limit)
    items_docs = await cursor.to_list(length=limit)
    return {"items": [to_product(d).model_dump() for d in items_docs], "total": total}

@api_router.get("/products/{pid}", response_model=Product)
async def get_product(pid: str):
    doc = await db.products.find_one({"id": pid}, {"_id": 0})
    if not doc:
        # also try _id
        doc = await db.products.find_one({"_id": pid}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return to_product(doc)

# New: Contact
@api_router.post("/contact", response_model=Contact, status_code=201)
async def post_contact(input: ContactCreate):
    contact = Contact(**input.model_dump())
    await db.contacts.insert_one(contact.model_dump())
    return contact

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def on_startup():
    await ensure_indexes()
    await seed_products_if_empty()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()