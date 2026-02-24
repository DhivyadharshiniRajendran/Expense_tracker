from fastapi import APIRouter

router = APIRouter(prefix="/budgets", tags=["budgets"])

@router.get("/current")
def get_current_budget():
    return {
        "month": "2024-07-01",
        "total": 5950.0,
        "categories": [
            {"name": "Cafe & Restaurants", "spent": 740, "color": "#FF6384"},
            {"name": "Entertainment", "spent": 500, "color": "#36A2EB"},
            {"name": "Food & Groceries", "spent": 4000, "color": "#FFCE56"},
            {"name": "Health & Beauty", "spent": 500, "color": "#4BC0C0"},
            {"name": "Traveling", "spent": 710, "color": "#9966FF"},
        ]
    }
