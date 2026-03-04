"""
Demo Backend - PT. Gratia Makmur Sentosa ERP System
Flask API serving mock data for demo purposes
"""
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta
import random
import math

# Seed random for consistent demo data across refreshes
random.seed(42)

app = Flask(__name__)
CORS(app)

# Global data cache — generated once at startup
_data_cache = {}

from functools import wraps

def cached_response(f):
    """Cache endpoint response so data stays consistent across refreshes."""
    @wraps(f)
    def decorated(*args, **kwargs):
        cache_key = f.__name__
        if cache_key not in _data_cache:
            _data_cache[cache_key] = f(*args, **kwargs)
        return _data_cache[cache_key]
    return decorated

# ============================================================
# MOCK DATA GENERATORS
# ============================================================

def generate_production_data():
    """Generate realistic production data for the last 12 months"""
    months = []
    base_output = 850
    for i in range(12):
        date = datetime.now() - timedelta(days=30 * (11 - i))
        variation = random.uniform(-0.1, 0.15)
        output = int(base_output * (1 + variation) * (1 + i * 0.02))
        months.append({
            "month": date.strftime("%b %Y"),
            "month_short": date.strftime("%b"),
            "output_tons": output,
            "target_tons": int(base_output * (1 + i * 0.02)),
            "efficiency": round(random.uniform(82, 96), 1),
            "oee": round(random.uniform(75, 92), 1),
            "defect_rate": round(random.uniform(1.2, 4.5), 1),
        })
    return months


def generate_sales_data():
    """Generate realistic sales data"""
    customers = [
        "PT. Maju Bersama", "CV. Sentosa Jaya", "PT. Abadi Makmur",
        "PT. Karya Utama", "CV. Berkah Sejahtera", "PT. Prima Textile",
        "PT. Global Nonwoven", "CV. Mega Industri", "PT. Cahaya Mandiri",
        "PT. Surya Perkasa"
    ]
    products = [
        "Geotextile 200gsm", "Filter Fabric 150gsm", "Agrotextile 100gsm",
        "Roofing Mat 180gsm", "Automotive Felt 250gsm", "Medical Nonwoven 50gsm",
        "Insulation Mat 300gsm", "Wipes Base 40gsm"
    ]
    orders = []
    for i in range(20):
        date = datetime.now() - timedelta(days=random.randint(0, 90))
        qty = random.randint(5, 50)
        price = random.uniform(15000, 85000)
        orders.append({
            "id": f"SO-2026-{1000+i}",
            "date": date.strftime("%Y-%m-%d"),
            "customer": random.choice(customers),
            "product": random.choice(products),
            "quantity_tons": qty,
            "unit_price": round(price, 0),
            "total": round(qty * price, 0),
            "status": random.choice(["confirmed", "in_production", "delivered", "pending"]),
        })
    return sorted(orders, key=lambda x: x["date"], reverse=True)


def generate_machine_data():
    """Generate machine/OEE data"""
    machines = []
    machine_names = [
        ("MC-01", "Spunbond Line 1"), ("MC-02", "Spunbond Line 2"),
        ("MC-03", "Meltblown Line 1"), ("MC-04", "Needle Punch Line 1"),
        ("MC-05", "Calendar Line 1"), ("MC-06", "Slitting Machine 1"),
        ("MC-07", "Lamination Line 1"),
    ]
    for code, name in machine_names:
        avail = round(random.uniform(85, 98), 1)
        perf = round(random.uniform(80, 95), 1)
        qual = round(random.uniform(92, 99.5), 1)
        machines.append({
            "code": code,
            "name": name,
            "availability": avail,
            "performance": perf,
            "quality": qual,
            "oee": round(avail * perf * qual / 10000, 1),
            "status": random.choice(["running", "running", "running", "idle", "maintenance"]),
            "current_wo": f"WO-{random.randint(100, 999)}",
            "output_today": round(random.uniform(5, 25), 1),
        })
    return machines


def generate_inventory_data():
    """Generate inventory/warehouse data"""
    items = [
        {"name": "PP Granule (Homo)", "category": "Raw Material", "uom": "Kg", "min_stock": 50000},
        {"name": "PP Granule (Copo)", "category": "Raw Material", "uom": "Kg", "min_stock": 30000},
        {"name": "Masterbatch White", "category": "Raw Material", "uom": "Kg", "min_stock": 5000},
        {"name": "Masterbatch Black", "category": "Raw Material", "uom": "Kg", "min_stock": 3000},
        {"name": "UV Stabilizer", "category": "Additive", "uom": "Kg", "min_stock": 2000},
        {"name": "Geotextile 200gsm", "category": "Finished Good", "uom": "Roll", "min_stock": 100},
        {"name": "Filter Fabric 150gsm", "category": "Finished Good", "uom": "Roll", "min_stock": 80},
        {"name": "Agrotextile 100gsm", "category": "Finished Good", "uom": "Roll", "min_stock": 150},
        {"name": "Core Tube 3inch", "category": "Packaging", "uom": "Pcs", "min_stock": 500},
        {"name": "Stretch Film", "category": "Packaging", "uom": "Roll", "min_stock": 200},
    ]
    result = []
    for i, item in enumerate(items):
        stock = random.randint(int(item["min_stock"] * 0.3), int(item["min_stock"] * 3))
        result.append({
            "id": i + 1,
            "name": item["name"],
            "category": item["category"],
            "uom": item["uom"],
            "stock": stock,
            "min_stock": item["min_stock"],
            "value": round(stock * random.uniform(10, 150), 0),
            "status": "low" if stock < item["min_stock"] else "ok",
            "location": random.choice(["Gudang A", "Gudang B", "Gudang C"]),
        })
    return result


def generate_hr_data():
    """Generate HR summary data"""
    return {
        "total_employees": 187,
        "departments": [
            {"name": "Produksi", "count": 98, "color": "#3b82f6"},
            {"name": "Quality Control", "count": 15, "color": "#10b981"},
            {"name": "Warehouse", "count": 22, "color": "#f59e0b"},
            {"name": "Maintenance", "count": 12, "color": "#ef4444"},
            {"name": "Sales & Marketing", "count": 14, "color": "#8b5cf6"},
            {"name": "Finance & Accounting", "count": 10, "color": "#06b6d4"},
            {"name": "HR & GA", "count": 8, "color": "#ec4899"},
            {"name": "R&D", "count": 5, "color": "#14b8a6"},
            {"name": "IT", "count": 3, "color": "#6366f1"},
        ],
        "attendance_today": {"present": 172, "absent": 8, "leave": 5, "late": 2},
        "shifts": [
            {"name": "Shift 1", "time": "06:00 - 14:00", "workers": 62},
            {"name": "Shift 2", "time": "14:00 - 22:00", "workers": 58},
            {"name": "Shift 3", "time": "22:00 - 06:00", "workers": 42},
        ],
    }


def generate_finance_summary():
    """Generate finance summary data"""
    months = []
    for i in range(12):
        date = datetime.now() - timedelta(days=30 * (11 - i))
        revenue = random.uniform(2.5, 5.0) * 1e9
        cogs = revenue * random.uniform(0.55, 0.70)
        opex = revenue * random.uniform(0.12, 0.20)
        months.append({
            "month": date.strftime("%b"),
            "revenue": round(revenue / 1e9, 2),
            "cogs": round(cogs / 1e9, 2),
            "gross_profit": round((revenue - cogs) / 1e9, 2),
            "net_profit": round((revenue - cogs - opex) / 1e9, 2),
        })
    return {
        "monthly": months,
        "summary": {
            "total_revenue": round(sum(m["revenue"] for m in months), 2),
            "total_profit": round(sum(m["net_profit"] for m in months), 2),
            "avg_margin": round(sum(m["net_profit"] for m in months) / sum(m["revenue"] for m in months) * 100, 1),
            "ar_outstanding": round(random.uniform(3, 8) * 1e9 / 1e9, 2),
            "ap_outstanding": round(random.uniform(2, 5) * 1e9 / 1e9, 2),
        }
    }


def generate_quality_data():
    """Generate quality control data"""
    return {
        "inspections_today": random.randint(5, 15),
        "pass_rate": round(random.uniform(94, 99), 1),
        "open_capa": random.randint(2, 8),
        "defect_categories": [
            {"name": "Berat Tidak Sesuai", "count": random.randint(3, 15), "color": "#ef4444"},
            {"name": "Lebar Kurang", "count": random.randint(2, 10), "color": "#f59e0b"},
            {"name": "Noda/Kontaminasi", "count": random.randint(1, 8), "color": "#8b5cf6"},
            {"name": "Tensile Rendah", "count": random.randint(1, 6), "color": "#06b6d4"},
            {"name": "Elongation Tinggi", "count": random.randint(0, 4), "color": "#10b981"},
        ],
        "recent_inspections": [
            {"id": f"QC-{random.randint(1000,9999)}", "product": "Geotextile 200gsm", "result": "Pass", "date": "2026-03-04"},
            {"id": f"QC-{random.randint(1000,9999)}", "product": "Filter Fabric 150gsm", "result": "Pass", "date": "2026-03-04"},
            {"id": f"QC-{random.randint(1000,9999)}", "product": "Agrotextile 100gsm", "result": "Fail", "date": "2026-03-03"},
            {"id": f"QC-{random.randint(1000,9999)}", "product": "Roofing Mat 180gsm", "result": "Pass", "date": "2026-03-03"},
        ]
    }


# ============================================================
# API ROUTES
# ============================================================

@app.route("/api/demo/dashboard", methods=["GET"])
@cached_response
def dashboard():
    production = generate_production_data()
    machines = generate_machine_data()
    latest = production[-1] if production else {}
    return jsonify({
        "success": True,
        "data": {
            "kpis": {
                "daily_output": round(random.uniform(25, 45), 1),
                "monthly_output": latest.get("output_tons", 0),
                "oee_avg": round(sum(m["oee"] for m in machines) / len(machines), 1),
                "quality_rate": round(random.uniform(95, 99), 1),
                "on_time_delivery": round(random.uniform(88, 98), 1),
                "active_work_orders": random.randint(8, 20),
                "pending_orders": random.randint(5, 15),
                "machine_utilization": round(random.uniform(78, 95), 1),
            },
            "production_trend": production,
            "machines": machines,
        }
    })


@app.route("/api/demo/sales", methods=["GET"])
@cached_response
def sales():
    orders = generate_sales_data()
    return jsonify({
        "success": True,
        "data": {
            "orders": orders,
            "summary": {
                "total_orders": len(orders),
                "total_revenue": round(sum(o["total"] for o in orders), 0),
                "confirmed": len([o for o in orders if o["status"] == "confirmed"]),
                "in_production": len([o for o in orders if o["status"] == "in_production"]),
                "delivered": len([o for o in orders if o["status"] == "delivered"]),
                "pending": len([o for o in orders if o["status"] == "pending"]),
            },
            "top_customers": [
                {"name": "PT. Maju Bersama", "revenue": round(random.uniform(1, 5) * 1e9, 0), "orders": random.randint(10, 30)},
                {"name": "CV. Sentosa Jaya", "revenue": round(random.uniform(0.8, 3) * 1e9, 0), "orders": random.randint(8, 20)},
                {"name": "PT. Abadi Makmur", "revenue": round(random.uniform(0.5, 2) * 1e9, 0), "orders": random.randint(5, 15)},
            ]
        }
    })


@app.route("/api/demo/production", methods=["GET"])
@cached_response
def production():
    return jsonify({
        "success": True,
        "data": {
            "machines": generate_machine_data(),
            "production_trend": generate_production_data(),
            "work_orders": [
                {"id": f"WO-{i}", "product": p, "qty": random.randint(10, 100),
                 "machine": f"MC-0{random.randint(1,7)}", "progress": random.randint(0, 100),
                 "status": random.choice(["in_progress", "completed", "pending", "in_progress"]),
                 "start_date": (datetime.now() - timedelta(days=random.randint(0, 14))).strftime("%Y-%m-%d")}
                for i, p in enumerate([
                    "Geotextile 200gsm", "Filter Fabric 150gsm", "Agrotextile 100gsm",
                    "Roofing Mat 180gsm", "Automotive Felt 250gsm", "Medical Nonwoven 50gsm",
                    "Insulation Mat 300gsm", "Wipes Base 40gsm"
                ], start=101)
            ]
        }
    })


@app.route("/api/demo/inventory", methods=["GET"])
@cached_response
def inventory():
    items = generate_inventory_data()
    return jsonify({
        "success": True,
        "data": {
            "items": items,
            "summary": {
                "total_items": len(items),
                "low_stock": len([i for i in items if i["status"] == "low"]),
                "total_value": round(sum(i["value"] for i in items), 0),
                "categories": {
                    "Raw Material": len([i for i in items if i["category"] == "Raw Material"]),
                    "Finished Good": len([i for i in items if i["category"] == "Finished Good"]),
                    "Packaging": len([i for i in items if i["category"] == "Packaging"]),
                    "Additive": len([i for i in items if i["category"] == "Additive"]),
                }
            }
        }
    })


@app.route("/api/demo/hr", methods=["GET"])
@cached_response
def hr():
    return jsonify({"success": True, "data": generate_hr_data()})


@app.route("/api/demo/finance", methods=["GET"])
@cached_response
def finance():
    return jsonify({"success": True, "data": generate_finance_summary()})


@app.route("/api/demo/quality", methods=["GET"])
@cached_response
def quality():
    return jsonify({"success": True, "data": generate_quality_data()})


@app.route("/api/demo/mrp", methods=["GET"])
@cached_response
def mrp():
    """MRP - Material Requirements Planning"""
    materials = [
        "PP Granule (Homo)", "PP Granule (Copo)", "Masterbatch White",
        "Masterbatch Black", "UV Stabilizer", "Core Tube 3inch",
        "Stretch Film", "Carton Box", "Label Sticker"
    ]
    requirements = []
    for i, mat in enumerate(materials):
        required = random.randint(5000, 80000)
        on_hand = random.randint(1000, 60000)
        on_order = random.randint(0, 30000)
        shortage = max(0, required - on_hand - on_order)
        requirements.append({
            "id": i + 1,
            "material": mat,
            "required_qty": required,
            "on_hand": on_hand,
            "on_order": on_order,
            "shortage": shortage,
            "uom": "Kg" if i < 5 else "Pcs",
            "status": "shortage" if shortage > 0 else "sufficient",
            "lead_time_days": random.randint(3, 21),
            "suggested_action": "Create PO" if shortage > 0 else "No action",
        })
    return jsonify({
        "success": True,
        "data": {
            "requirements": requirements,
            "summary": {
                "total_materials": len(requirements),
                "shortages": len([r for r in requirements if r["status"] == "shortage"]),
                "sufficient": len([r for r in requirements if r["status"] == "sufficient"]),
                "total_po_needed": len([r for r in requirements if r["shortage"] > 0]),
                "planning_horizon": "30 days",
            },
            "demand_forecast": [
                {"month": (datetime.now() + timedelta(days=30*i)).strftime("%b"), "demand": random.randint(600, 1200)}
                for i in range(6)
            ],
        }
    })


@app.route("/api/demo/maintenance", methods=["GET"])
@cached_response
def maintenance():
    """Maintenance module data"""
    machines = ["MC-01", "MC-02", "MC-03", "MC-04", "MC-05", "MC-06", "MC-07"]
    schedules = []
    for i in range(12):
        date = datetime.now() + timedelta(days=random.randint(-10, 30))
        machine = random.choice(machines)
        schedules.append({
            "id": f"MNT-{1000+i}",
            "machine": machine,
            "type": random.choice(["Preventive", "Preventive", "Corrective", "Predictive"]),
            "description": random.choice([
                "Ganti bearing utama", "Cek sistem hidrolik", "Lubrication rutin",
                "Ganti filter oli", "Inspeksi belt conveyor", "Kalibrasi sensor suhu",
                "Ganti seal pompa", "Cleaning heat exchanger", "Cek electrical panel",
                "Penggantian roller", "Alignment motor", "Pengecekan vibration",
            ]),
            "scheduled_date": date.strftime("%Y-%m-%d"),
            "priority": random.choice(["high", "medium", "low"]),
            "status": random.choice(["scheduled", "in_progress", "completed", "overdue"]),
            "assigned_to": random.choice(["Andi S.", "Budi R.", "Cahyo W.", "Dimas P."]),
            "estimated_hours": round(random.uniform(1, 8), 1),
        })
    return jsonify({
        "success": True,
        "data": {
            "schedules": sorted(schedules, key=lambda x: x["scheduled_date"]),
            "summary": {
                "total_scheduled": len(schedules),
                "completed": len([s for s in schedules if s["status"] == "completed"]),
                "overdue": len([s for s in schedules if s["status"] == "overdue"]),
                "in_progress": len([s for s in schedules if s["status"] == "in_progress"]),
                "mtbf_hours": round(random.uniform(150, 300), 0),
                "mttr_hours": round(random.uniform(2, 8), 1),
                "pm_compliance": round(random.uniform(85, 98), 1),
            },
            "cost_monthly": [
                {"month": (datetime.now() - timedelta(days=30*(5-i))).strftime("%b"), 
                 "preventive": round(random.uniform(5, 15), 1),
                 "corrective": round(random.uniform(2, 10), 1),
                 "spare_parts": round(random.uniform(3, 12), 1)}
                for i in range(6)
            ],
        }
    })


@app.route("/api/demo/shipping", methods=["GET"])
@cached_response
def shipping():
    """Shipping & logistics data"""
    customers = ["PT. Maju Bersama", "CV. Sentosa Jaya", "PT. Abadi Makmur",
                  "PT. Karya Utama", "CV. Berkah Sejahtera"]
    carriers = ["JNE Cargo", "TIKI Reguler", "Ekspedisi Sendiri", "SiCepat Cargo", "Pos Logistik"]
    deliveries = []
    for i in range(15):
        date = datetime.now() - timedelta(days=random.randint(-5, 20))
        deliveries.append({
            "id": f"DO-2026-{500+i}",
            "order_ref": f"SO-2026-{1000+random.randint(0,19)}",
            "customer": random.choice(customers),
            "destination": random.choice(["Jakarta", "Surabaya", "Bandung", "Semarang", "Medan", "Makassar"]),
            "carrier": random.choice(carriers),
            "ship_date": date.strftime("%Y-%m-%d"),
            "weight_kg": random.randint(500, 10000),
            "packages": random.randint(5, 50),
            "status": random.choice(["preparing", "shipped", "in_transit", "delivered", "delivered"]),
            "eta": (date + timedelta(days=random.randint(1, 7))).strftime("%Y-%m-%d"),
        })
    return jsonify({
        "success": True,
        "data": {
            "deliveries": sorted(deliveries, key=lambda x: x["ship_date"], reverse=True),
            "summary": {
                "total_shipments": len(deliveries),
                "delivered": len([d for d in deliveries if d["status"] == "delivered"]),
                "in_transit": len([d for d in deliveries if d["status"] == "in_transit"]),
                "preparing": len([d for d in deliveries if d["status"] == "preparing"]),
                "on_time_rate": round(random.uniform(88, 97), 1),
                "avg_delivery_days": round(random.uniform(2.5, 5.0), 1),
            },
            "by_destination": [
                {"city": c, "count": random.randint(5, 30)}
                for c in ["Jakarta", "Surabaya", "Bandung", "Semarang", "Medan"]
            ],
        }
    })


@app.route("/api/demo/purchasing", methods=["GET"])
@cached_response
def purchasing():
    """Purchasing module data"""
    suppliers = [
        ("PT. Polymer Indo", "Raw Material"), ("CV. Chemical Supply", "Additive"),
        ("PT. Packaging Jaya", "Packaging"), ("PT. Spare Part Global", "Spare Parts"),
        ("CV. Alat Teknik", "Tools"), ("PT. Kimia Farma", "Chemical"),
    ]
    purchase_orders = []
    for i in range(12):
        supplier = random.choice(suppliers)
        date = datetime.now() - timedelta(days=random.randint(0, 45))
        amount = random.uniform(10, 200) * 1e6
        purchase_orders.append({
            "id": f"PO-2026-{200+i}",
            "date": date.strftime("%Y-%m-%d"),
            "supplier": supplier[0],
            "category": supplier[1],
            "items": random.randint(1, 8),
            "total_amount": round(amount, 0),
            "status": random.choice(["draft", "approved", "ordered", "received", "received"]),
            "delivery_date": (date + timedelta(days=random.randint(7, 30))).strftime("%Y-%m-%d"),
            "payment_terms": random.choice(["Net 30", "Net 60", "COD", "Net 14"]),
        })
    return jsonify({
        "success": True,
        "data": {
            "purchase_orders": sorted(purchase_orders, key=lambda x: x["date"], reverse=True),
            "summary": {
                "total_po": len(purchase_orders),
                "total_amount": round(sum(p["total_amount"] for p in purchase_orders), 0),
                "pending_approval": len([p for p in purchase_orders if p["status"] == "draft"]),
                "awaiting_delivery": len([p for p in purchase_orders if p["status"] == "ordered"]),
                "received": len([p for p in purchase_orders if p["status"] == "received"]),
            },
            "top_suppliers": [
                {"name": s[0], "total": round(random.uniform(200, 800) * 1e6, 0), 
                 "orders": random.randint(5, 25), "rating": round(random.uniform(3.5, 5.0), 1)}
                for s in suppliers[:4]
            ],
            "spend_by_category": [
                {"category": "Raw Material", "amount": round(random.uniform(500, 1500) * 1e6, 0), "color": "#6366f1"},
                {"category": "Packaging", "amount": round(random.uniform(100, 400) * 1e6, 0), "color": "#14b8a6"},
                {"category": "Spare Parts", "amount": round(random.uniform(50, 200) * 1e6, 0), "color": "#f59e0b"},
                {"category": "Additive", "amount": round(random.uniform(80, 300) * 1e6, 0), "color": "#ef4444"},
                {"category": "Others", "amount": round(random.uniform(20, 100) * 1e6, 0), "color": "#8b5cf6"},
            ],
        }
    })


@app.route("/api/demo/rnd", methods=["GET"])
@cached_response
def rnd():
    """R&D module data"""
    projects = [
        {"name": "Biodegradable Nonwoven", "category": "New Product", "phase": "Testing"},
        {"name": "High-strength Geotextile", "category": "Product Improvement", "phase": "Pilot"},
        {"name": "Recycled PP Formula", "category": "Sustainability", "phase": "Research"},
        {"name": "Nano-coating Technology", "category": "New Technology", "phase": "Concept"},
        {"name": "Anti-UV Agrotextile", "category": "Product Improvement", "phase": "Validation"},
        {"name": "Medical Grade 2.0", "category": "New Product", "phase": "Testing"},
    ]
    result = []
    for i, proj in enumerate(projects):
        result.append({
            "id": f"RD-{100+i}",
            "name": proj["name"],
            "category": proj["category"],
            "phase": proj["phase"],
            "progress": random.randint(15, 95),
            "lead": random.choice(["Dr. Rina S.", "Ir. Hendra W.", "Ir. Siti N.", "Dr. Andi M."]),
            "start_date": (datetime.now() - timedelta(days=random.randint(30, 180))).strftime("%Y-%m-%d"),
            "target_date": (datetime.now() + timedelta(days=random.randint(30, 180))).strftime("%Y-%m-%d"),
            "budget": round(random.uniform(50, 500) * 1e6, 0),
            "spent": round(random.uniform(10, 300) * 1e6, 0),
            "experiments": random.randint(3, 20),
            "status": random.choice(["on_track", "on_track", "delayed", "on_track", "ahead"]),
        })
    return jsonify({
        "success": True,
        "data": {
            "projects": result,
            "summary": {
                "total_projects": len(result),
                "active": len([r for r in result if r["status"] != "completed"]),
                "on_track": len([r for r in result if r["status"] == "on_track"]),
                "delayed": len([r for r in result if r["status"] == "delayed"]),
                "total_budget": round(sum(r["budget"] for r in result), 0),
                "total_experiments": sum(r["experiments"] for r in result),
            },
            "by_phase": [
                {"phase": "Concept", "count": len([r for r in result if r["phase"] == "Concept"]), "color": "#8b5cf6"},
                {"phase": "Research", "count": len([r for r in result if r["phase"] == "Research"]), "color": "#6366f1"},
                {"phase": "Testing", "count": len([r for r in result if r["phase"] == "Testing"]), "color": "#14b8a6"},
                {"phase": "Pilot", "count": len([r for r in result if r["phase"] == "Pilot"]), "color": "#f59e0b"},
                {"phase": "Validation", "count": len([r for r in result if r["phase"] == "Validation"]), "color": "#10b981"},
            ],
        }
    })


@app.route("/api/demo/bom", methods=["GET"])
@cached_response
def bom():
    """Bill of Materials data"""
    products = [
        {"product": "Geotextile 200gsm", "code": "FG-GT200"},
        {"product": "Filter Fabric 150gsm", "code": "FG-FF150"},
        {"product": "Agrotextile 100gsm", "code": "FG-AG100"},
        {"product": "Roofing Mat 180gsm", "code": "FG-RM180"},
        {"product": "Medical Nonwoven 50gsm", "code": "FG-MN050"},
    ]
    bom_list = []
    for i, prod in enumerate(products):
        materials = [
            {"material": "PP Granule (Homo)", "qty_per_ton": round(random.uniform(800, 950), 1), "uom": "Kg", "cost_per_unit": round(random.uniform(18, 25), 2)},
            {"material": "Masterbatch White", "qty_per_ton": round(random.uniform(15, 30), 1), "uom": "Kg", "cost_per_unit": round(random.uniform(45, 65), 2)},
            {"material": "UV Stabilizer", "qty_per_ton": round(random.uniform(5, 15), 1), "uom": "Kg", "cost_per_unit": round(random.uniform(80, 120), 2)},
            {"material": "Core Tube 3inch", "qty_per_ton": round(random.uniform(8, 15), 0), "uom": "Pcs", "cost_per_unit": round(random.uniform(12, 18), 2)},
            {"material": "Stretch Film", "qty_per_ton": round(random.uniform(2, 5), 1), "uom": "Roll", "cost_per_unit": round(random.uniform(35, 50), 2)},
        ]
        total_cost = sum(m["qty_per_ton"] * m["cost_per_unit"] for m in materials)
        bom_list.append({
            "id": f"BOM-{100+i}",
            "product": prod["product"],
            "code": prod["code"],
            "revision": f"Rev.{random.randint(1,5)}",
            "materials": materials,
            "total_material_count": len(materials),
            "total_cost_per_ton": round(total_cost, 0),
            "status": random.choice(["active", "active", "draft"]),
            "last_updated": (datetime.now() - timedelta(days=random.randint(1, 60))).strftime("%Y-%m-%d"),
        })
    return jsonify({
        "success": True,
        "data": {
            "bom_list": bom_list,
            "summary": {
                "total_bom": len(bom_list),
                "active": len([b for b in bom_list if b["status"] == "active"]),
                "avg_cost_per_ton": round(sum(b["total_cost_per_ton"] for b in bom_list) / len(bom_list), 0),
                "total_materials_used": len(set(m["material"] for b in bom_list for m in b["materials"])),
            },
        }
    })


@app.route("/api/demo/oee", methods=["GET"])
@cached_response
def oee_detail():
    """OEE Monitoring detailed data"""
    machines = generate_machine_data()
    oee_trend = []
    for i in range(30):
        date = datetime.now() - timedelta(days=29-i)
        oee_trend.append({
            "date": date.strftime("%d/%m"),
            "oee": round(random.uniform(70, 95), 1),
            "availability": round(random.uniform(85, 98), 1),
            "performance": round(random.uniform(78, 96), 1),
            "quality": round(random.uniform(92, 99.5), 1),
            "target": 85,
        })
    downtime_reasons = [
        {"reason": "Ganti Roll/Die", "minutes": random.randint(30, 120), "count": random.randint(2, 8)},
        {"reason": "Material Habis", "minutes": random.randint(20, 90), "count": random.randint(1, 5)},
        {"reason": "Breakdown Mesin", "minutes": random.randint(60, 240), "count": random.randint(1, 3)},
        {"reason": "Changeover Produk", "minutes": random.randint(45, 150), "count": random.randint(2, 6)},
        {"reason": "Cleaning/Setup", "minutes": random.randint(15, 60), "count": random.randint(3, 10)},
        {"reason": "Quality Hold", "minutes": random.randint(10, 45), "count": random.randint(1, 4)},
    ]
    return jsonify({
        "success": True,
        "data": {
            "machines": machines,
            "oee_trend": oee_trend,
            "overall_oee": round(sum(m["oee"] for m in machines) / len(machines), 1),
            "downtime_reasons": sorted(downtime_reasons, key=lambda x: x["minutes"], reverse=True),
            "total_downtime_minutes": sum(d["minutes"] for d in downtime_reasons),
            "shift_comparison": [
                {"shift": "Shift 1 (06-14)", "oee": round(random.uniform(80, 92), 1)},
                {"shift": "Shift 2 (14-22)", "oee": round(random.uniform(78, 90), 1)},
                {"shift": "Shift 3 (22-06)", "oee": round(random.uniform(72, 85), 1)},
            ],
        }
    })


@app.route("/api/demo/waste", methods=["GET"])
@cached_response
def waste():
    """Waste Management data"""
    waste_types = [
        {"type": "PP Trim/Edge", "category": "Recyclable"},
        {"type": "Start-up Waste", "category": "Recyclable"},
        {"type": "Off-spec Product", "category": "Downgrade"},
        {"type": "Contaminated Material", "category": "Non-recyclable"},
        {"type": "Packaging Waste", "category": "Recyclable"},
        {"type": "Dust/Fiber", "category": "Non-recyclable"},
    ]
    records = []
    for i, wt in enumerate(waste_types):
        qty = round(random.uniform(0.5, 8.0), 2)
        records.append({
            "id": i+1,
            "type": wt["type"],
            "category": wt["category"],
            "qty_tons": qty,
            "value_recovery": round(qty * random.uniform(2, 8) * 1e6, 0) if wt["category"] != "Non-recyclable" else 0,
            "disposal_method": "Reprocessing" if wt["category"] == "Recyclable" else ("Sell as 2nd grade" if wt["category"] == "Downgrade" else "Disposal"),
        })
    monthly_waste = [
        {"month": (datetime.now() - timedelta(days=30*(5-i))).strftime("%b"),
         "total_waste": round(random.uniform(8, 25), 1),
         "recycled": round(random.uniform(5, 18), 1),
         "disposed": round(random.uniform(2, 7), 1)}
        for i in range(6)
    ]
    total_production = random.uniform(800, 1200)
    total_waste = sum(r["qty_tons"] for r in records)
    return jsonify({
        "success": True,
        "data": {
            "records": records,
            "monthly": monthly_waste,
            "summary": {
                "total_waste": round(total_waste, 2),
                "waste_rate": round(total_waste / total_production * 100, 2),
                "recycled_pct": round(sum(r["qty_tons"] for r in records if r["category"] == "Recyclable") / total_waste * 100, 1),
                "recovery_value": round(sum(r["value_recovery"] for r in records), 0),
                "target_rate": 3.0,
            },
        }
    })


@app.route("/api/demo/reports", methods=["GET"])
@cached_response
def reports():
    """Reports & Analytics data"""
    available_reports = [
        {"name": "Production Summary", "category": "Production", "frequency": "Daily", "last_generated": (datetime.now() - timedelta(hours=random.randint(1, 24))).strftime("%Y-%m-%d %H:%M")},
        {"name": "OEE Analysis", "category": "Production", "frequency": "Weekly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 7))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Sales Revenue", "category": "Sales", "frequency": "Monthly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 30))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Quality Inspection", "category": "Quality", "frequency": "Daily", "last_generated": (datetime.now() - timedelta(hours=random.randint(1, 12))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Inventory Valuation", "category": "Warehouse", "frequency": "Monthly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 15))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Profit & Loss", "category": "Finance", "frequency": "Monthly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 30))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Employee Attendance", "category": "HR", "frequency": "Daily", "last_generated": (datetime.now() - timedelta(hours=random.randint(1, 8))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Maintenance Log", "category": "Maintenance", "frequency": "Weekly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 7))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Waste Analysis", "category": "Production", "frequency": "Weekly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 7))).strftime("%Y-%m-%d %H:%M")},
        {"name": "Purchasing Summary", "category": "Purchasing", "frequency": "Monthly", "last_generated": (datetime.now() - timedelta(days=random.randint(1, 30))).strftime("%Y-%m-%d %H:%M")},
    ]
    for i, r in enumerate(available_reports):
        r["id"] = i + 1
        r["status"] = random.choice(["ready", "ready", "generating", "ready"])
    return jsonify({
        "success": True,
        "data": {
            "reports": available_reports,
            "summary": {
                "total_reports": len(available_reports),
                "categories": len(set(r["category"] for r in available_reports)),
                "generated_today": random.randint(3, 8),
                "scheduled": random.randint(5, 12),
            },
            "recent_exports": [
                {"name": "Production_Summary_Mar2026.xlsx", "size": f"{random.randint(50, 500)}KB", "date": datetime.now().strftime("%Y-%m-%d"), "user": "Admin"},
                {"name": "OEE_Report_W9.pdf", "size": f"{random.randint(100, 800)}KB", "date": (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d"), "user": "Supervisor"},
                {"name": "Inventory_Val_Feb2026.xlsx", "size": f"{random.randint(200, 1000)}KB", "date": (datetime.now() - timedelta(days=3)).strftime("%Y-%m-%d"), "user": "Admin"},
            ],
        }
    })


@app.route("/api/demo/documents", methods=["GET"])
@cached_response
def documents():
    """Document Management data"""
    docs = [
        {"name": "SOP Produksi Spunbond", "type": "SOP", "department": "Produksi", "version": "3.2"},
        {"name": "WI Inspeksi QC", "type": "Work Instruction", "department": "Quality", "version": "2.1"},
        {"name": "Form Checklist Mesin", "type": "Form", "department": "Maintenance", "version": "1.5"},
        {"name": "Policy K3", "type": "Policy", "department": "HR & GA", "version": "4.0"},
        {"name": "SOP Penerimaan Barang", "type": "SOP", "department": "Warehouse", "version": "2.3"},
        {"name": "Manual ERP System", "type": "Manual", "department": "IT", "version": "5.1"},
        {"name": "SOP Pengiriman", "type": "SOP", "department": "Shipping", "version": "1.8"},
        {"name": "Form Permintaan Material", "type": "Form", "department": "Produksi", "version": "2.0"},
        {"name": "SOP Kalibrasi Alat QC", "type": "SOP", "department": "Quality", "version": "1.4"},
        {"name": "Policy Purchasing", "type": "Policy", "department": "Purchasing", "version": "2.6"},
    ]
    for i, d in enumerate(docs):
        d["id"] = f"DOC-{100+i}"
        d["status"] = random.choice(["active", "active", "under_review", "active"])
        d["last_updated"] = (datetime.now() - timedelta(days=random.randint(5, 180))).strftime("%Y-%m-%d")
        d["approved_by"] = random.choice(["Director", "Manager Produksi", "QMR", "HR Manager", "Plant Manager"])
    return jsonify({
        "success": True,
        "data": {
            "documents": docs,
            "summary": {
                "total_documents": len(docs),
                "active": len([d for d in docs if d["status"] == "active"]),
                "under_review": len([d for d in docs if d["status"] == "under_review"]),
                "by_type": {
                    "SOP": len([d for d in docs if d["type"] == "SOP"]),
                    "Form": len([d for d in docs if d["type"] == "Form"]),
                    "Policy": len([d for d in docs if d["type"] == "Policy"]),
                    "Work Instruction": len([d for d in docs if d["type"] == "Work Instruction"]),
                    "Manual": len([d for d in docs if d["type"] == "Manual"]),
                },
            },
        }
    })


@app.route("/api/demo/approval", methods=["GET"])
@cached_response
def approval():
    """Approval Workflow data"""
    types = ["Purchase Order", "Work Order", "Leave Request", "Material Request", "Overtime Request", "Budget Request"]
    workflows = []
    for i in range(10):
        req_type = random.choice(types)
        workflows.append({
            "id": f"APR-{1000+i}",
            "type": req_type,
            "requestor": random.choice(["Andi S.", "Budi R.", "Cahyo W.", "Dewi A.", "Eka P.", "Fitri N."]),
            "description": f"{req_type} - {random.choice(['Urgent', 'Regular', 'Replacement', 'New', 'Additional'])}",
            "amount": round(random.uniform(1, 200) * 1e6, 0) if req_type in ["Purchase Order", "Budget Request"] else None,
            "submitted_date": (datetime.now() - timedelta(days=random.randint(0, 10))).strftime("%Y-%m-%d"),
            "status": random.choice(["pending", "approved", "approved", "rejected", "pending"]),
            "current_approver": random.choice(["Manager Produksi", "Finance Manager", "HR Manager", "Plant Director", "Purchasing Manager"]),
            "priority": random.choice(["high", "medium", "low"]),
        })
    return jsonify({
        "success": True,
        "data": {
            "workflows": sorted(workflows, key=lambda x: x["submitted_date"], reverse=True),
            "summary": {
                "total": len(workflows),
                "pending": len([w for w in workflows if w["status"] == "pending"]),
                "approved_today": len([w for w in workflows if w["status"] == "approved"]),
                "rejected": len([w for w in workflows if w["status"] == "rejected"]),
                "avg_approval_time": f"{round(random.uniform(1, 4), 1)} hari",
            },
        }
    })


@app.route("/api/demo/packing", methods=["GET"])
@cached_response
def packing():
    """Packing List & WIP data"""
    packing_lists = []
    for i in range(8):
        rolls = random.randint(5, 30)
        packing_lists.append({
            "id": f"PL-{2000+i}",
            "work_order": f"WO-{random.randint(100, 200)}",
            "product": random.choice(["Geotextile 200gsm", "Filter Fabric 150gsm", "Agrotextile 100gsm", "Roofing Mat 180gsm"]),
            "machine": f"MC-0{random.randint(1, 7)}",
            "total_rolls": rolls,
            "total_weight_kg": round(rolls * random.uniform(50, 200), 1),
            "date": (datetime.now() - timedelta(days=random.randint(0, 14))).strftime("%Y-%m-%d"),
            "shift": random.choice(["Shift 1", "Shift 2", "Shift 3"]),
            "operator": random.choice(["Ahmad", "Budi", "Candra", "Deni", "Eko"]),
            "status": random.choice(["completed", "in_progress", "completed", "completed"]),
        })
    wip_items = [
        {"machine": f"MC-0{i+1}", "product": random.choice(["Geotextile 200gsm", "Filter 150gsm", "Agrotextile 100gsm"]),
         "qty_kg": round(random.uniform(500, 5000), 1), "start_time": f"{random.randint(6,22):02d}:00",
         "completion_pct": random.randint(10, 90)}
        for i in range(5)
    ]
    return jsonify({
        "success": True,
        "data": {
            "packing_lists": packing_lists,
            "wip_items": wip_items,
            "summary": {
                "total_packing_lists": len(packing_lists),
                "total_rolls_today": sum(p["total_rolls"] for p in packing_lists if p["date"] == datetime.now().strftime("%Y-%m-%d")),
                "wip_count": len(wip_items),
                "total_wip_kg": round(sum(w["qty_kg"] for w in wip_items), 1),
            },
        }
    })


@app.route("/api/demo/ai-chat", methods=["POST"])
def ai_chat():
    """AI Assistant with keyword-matching responses"""
    data = request.get_json() or {}
    message = (data.get("message", "")).lower().strip()

    # Keyword-based response mapping for contextual replies
    keyword_responses = [
        {
            "keywords": ["oee", "availability", "performance", "efisiensi", "mesin"],
            "response": "📊 **Analisis OEE Bulan Ini:**\n\n• OEE rata-rata: **87.3%** (↑ 2.1% dari bulan lalu)\n• Availability: 92.1% | Performance: 95.8% | Quality: 98.9%\n• Mesin MC-03 perlu perhatian — availability turun 5% karena unplanned stop tanggal 18 Feb\n• Rekomendasi: Jadwalkan inspeksi bearing MC-03 sebelum akhir minggu",
            "suggestions": ["Detail OEE per mesin", "Downtime analysis MC-03", "Trend OEE 6 bulan terakhir", "Bandingkan OEE per shift"]
        },
        {
            "keywords": ["revenue", "sales", "penjualan", "omzet", "pendapatan", "customer", "pelanggan"],
            "response": "💰 **Laporan Revenue Februari 2026:**\n\n• Total Revenue: **Rp 4.2 Miliar** (↑ 8% MoM)\n• Net Margin: 18.5% (target 17%)\n• Top 3 Customer:\n  1. PT. Maju Bersama — Rp 1.18M (28%)\n  2. CV. Karya Mandiri — Rp 840Jt (20%)\n  3. PT. Infratek Global — Rp 672Jt (16%)\n• 5 PO baru pending approval senilai Rp 780Jt",
            "suggestions": ["Detail piutang outstanding", "Forecast revenue Maret", "Customer dengan growth tertinggi", "Harga jual per produk"]
        },
        {
            "keywords": ["material", "bahan", "reorder", "stok", "stock", "inventory", "gudang", "warehouse"],
            "response": "📦 **Status Material & Inventory:**\n\n• ⚠️ 3 Material perlu di-reorder segera:\n  1. PP Granule (Homo) — sisa **15 ton** (min. 20 ton)\n  2. Masterbatch White — sisa **800 Kg** (min. 1,500 Kg)\n  3. UV Stabilizer — sisa **500 Kg** (min. 1,000 Kg)\n\n• Estimasi lead time supplier: 5-7 hari kerja\n• Total nilai inventory saat ini: Rp 2.8 Miliar\n• Warehouse utilization: 73%",
            "suggestions": ["Buat PO otomatis untuk material kritis", "Cek alternative supplier", "Laporan aging inventory", "History pemakaian material"]
        },
        {
            "keywords": ["maintenance", "perawatan", "mesin", "jadwal", "preventive", "pm"],
            "response": "🔧 **Jadwal Maintenance Minggu Ini:**\n\n• **Senin:** MC-07 — Inspeksi electrical panel (2 jam)\n• **Rabu:** MC-01 — Ganti bearing main roller (4 jam)\n• **Kamis:** MC-04 — Lubrication & greasing (1.5 jam)\n• **Jumat:** MC-06 — Inspeksi belt & tension adjustment (2 jam)\n\n✅ Semua spare part sudah tersedia di gudang\n📊 PM Compliance rate: 94.2% (target 95%)",
            "suggestions": ["Detail spare part yang dibutuhkan", "History kerusakan MC-01", "Biaya maintenance bulan ini", "Prediksi kerusakan berikutnya"]
        },
        {
            "keywords": ["quality", "kualitas", "qc", "defect", "reject", "inspeksi", "capa"],
            "response": "🔬 **Laporan Quality Control:**\n\n• Quality Rate: **97.2%** (target 97%)\n• Total Inspeksi bulan ini: 342 lot\n• Defect breakdown:\n  1. Berat Tidak Sesuai — 12 kasus (35%)\n  2. Lebar Kurang — 8 kasus (24%)\n  3. Visual Defect — 6 kasus (18%)\n  4. Tensile Kurang — 5 kasus (15%)\n  5. Elongation — 3 kasus (8%)\n\n🔄 CAPA aktif: 4 tindakan korektif (2 overdue)\n💡 Rekomendasi: Kalibrasi ulang weighing system MC-02",
            "suggestions": ["Detail CAPA yang overdue", "Trend quality 6 bulan", "Root cause analysis defect terbanyak", "Laporan CoA terbaru"]
        },
        {
            "keywords": ["produksi", "production", "output", "wo", "work order"],
            "response": "🏭 **Status Produksi Hari Ini:**\n\n• Work Order aktif: 8 WO\n• Output hari ini: 42.5 ton (target 45 ton — 94.4%)\n• Shift berjalan: Shift 2 (14:00 - 22:00)\n• Mesin running: 6/7 (MC-03 idle — waiting material)\n\n📋 WO Prioritas:\n  1. WO-2402-001 — Geotextile 200gsm (95% complete)\n  2. WO-2402-003 — Agrotextile 100gsm (68% complete)\n  3. WO-2402-005 — Filter Fabric 150gsm (42% complete)",
            "suggestions": ["Detail progress WO aktif", "Kapasitas available minggu depan", "Downtime hari ini", "Jadwal produksi besok"]
        },
        {
            "keywords": ["hr", "karyawan", "employee", "absensi", "shift", "gaji", "payroll"],
            "response": "👥 **Ringkasan HR & Karyawan:**\n\n• Total Karyawan Aktif: **187 orang**\n• Kehadiran hari ini: 94.1% (176/187)\n• Distribusi Shift:\n  - Shift 1 (06:00-14:00): 62 orang\n  - Shift 2 (14:00-22:00): 58 orang\n  - Shift 3 (22:00-06:00): 45 orang\n  - Non-shift: 22 orang\n\n• Cuti/Izin hari ini: 8 orang\n• Overtime minggu ini: 245 jam (Rp 28.5Jt)",
            "suggestions": ["Detail absensi per departemen", "Slip gaji bulan ini", "Jadwal cuti karyawan", "Rekap overtime"]
        },
        {
            "keywords": ["finance", "keuangan", "profit", "margin", "biaya", "cost", "hutang", "piutang"],
            "response": "📈 **Ringkasan Keuangan Februari 2026:**\n\n• Revenue: Rp 4.2 Miliar\n• COGS: Rp 2.94 Miliar\n• Gross Profit: Rp 1.26 Miliar (margin 30%)\n• Net Profit: Rp 777Jt (margin 18.5%)\n\n💳 Outstanding:\n• Piutang (AR): Rp 1.8 Miliar (aging < 30 hari: 65%)\n• Hutang (AP): Rp 1.2 Miliar (jatuh tempo < 15 hari: Rp 450Jt)\n\n📊 Cash Flow: Positif Rp 320Jt",
            "suggestions": ["Detail aging piutang", "Hutang jatuh tempo minggu ini", "Budget vs actual", "Laporan arus kas"]
        },
        {
            "keywords": ["shipping", "kirim", "delivery", "pengiriman", "ekspedisi"],
            "response": "🚚 **Status Pengiriman:**\n\n• Delivery hari ini: 5 DO\n• Rate on-time delivery: 92.3%\n• Avg delivery days: 2.8 hari\n\n📦 Pending shipment:\n  1. DO-2402-112 → PT. Maju Bersama (Jakarta) — 15 ton\n  2. DO-2402-113 → CV. Karya Mandiri (Surabaya) — 8 ton\n  3. DO-2402-114 → PT. Infratek (Semarang) — 12 ton",
            "suggestions": ["Tracking pengiriman aktif", "Biaya ekspedisi bulan ini", "Klaim pengiriman terlambat", "Jadwal pickup besok"]
        },
    ]

    # Find best matching response by keyword overlap
    best_match = None
    best_score = 0
    for entry in keyword_responses:
        score = sum(1 for kw in entry["keywords"] if kw in message)
        if score > best_score:
            best_score = score
            best_match = entry

    # Default response if no keyword match
    if not best_match or best_score == 0:
        response_text = (
            "👋 Saya AI Assistant ERP PT. Gratia Makmur Sentosa. "
            "Saya bisa membantu Anda dengan informasi tentang:\n\n"
            "• 📊 **OEE & Produksi** — status mesin, output, work order\n"
            "• 💰 **Sales & Revenue** — penjualan, customer, piutang\n"
            "• 📦 **Inventory & Material** — stok, reorder, gudang\n"
            "• 🔧 **Maintenance** — jadwal PM, spare part, biaya\n"
            "• 🔬 **Quality** — inspeksi, defect, CAPA\n"
            "• 👥 **HR** — karyawan, absensi, payroll\n"
            "• 📈 **Finance** — revenue, profit, AR/AP\n"
            "• 🚚 **Shipping** — pengiriman, tracking\n\n"
            "Silakan tanyakan topik spesifik untuk mendapatkan data detail!"
        )
        suggestions = [
            "Tampilkan laporan OEE minggu ini",
            "Berapa revenue bulan ini?",
            "Material apa yang perlu di-reorder?",
            "Jadwal maintenance minggu ini?",
            "Analisis kualitas produksi",
        ]
    else:
        response_text = best_match["response"]
        suggestions = best_match["suggestions"]

    return jsonify({
        "success": True,
        "data": {
            "response": response_text,
            "suggestions": suggestions
        }
    })


@app.route("/api/demo/products", methods=["GET"])
@cached_response
def products():
    """Product master data"""
    product_list = [
        {"code": "FG-GT200", "name": "Geotextile 200gsm", "category": "Geotextile", "gsm": 200, "width_cm": 400, "color": "White"},
        {"code": "FG-GT300", "name": "Geotextile 300gsm", "category": "Geotextile", "gsm": 300, "width_cm": 400, "color": "White"},
        {"code": "FG-FF150", "name": "Filter Fabric 150gsm", "category": "Filter Fabric", "gsm": 150, "width_cm": 320, "color": "White"},
        {"code": "FG-AG100", "name": "Agrotextile 100gsm", "category": "Agrotextile", "gsm": 100, "width_cm": 210, "color": "Black"},
        {"code": "FG-AG70", "name": "Agrotextile 70gsm", "category": "Agrotextile", "gsm": 70, "width_cm": 210, "color": "Black"},
        {"code": "FG-RM180", "name": "Roofing Mat 180gsm", "category": "Roofing", "gsm": 180, "width_cm": 105, "color": "Gray"},
        {"code": "FG-MN050", "name": "Medical Nonwoven 50gsm", "category": "Medical", "gsm": 50, "width_cm": 160, "color": "Blue"},
        {"code": "FG-MN030", "name": "Medical Mask 30gsm", "category": "Medical", "gsm": 30, "width_cm": 175, "color": "White"},
        {"code": "FG-HW120", "name": "Highway Fabric 120gsm", "category": "Geotextile", "gsm": 120, "width_cm": 600, "color": "White"},
        {"code": "FG-CS250", "name": "Construction Sheet 250gsm", "category": "Construction", "gsm": 250, "width_cm": 400, "color": "Gray"},
    ]
    for i, p in enumerate(product_list):
        p["id"] = i + 1
        p["price_per_kg"] = round(random.uniform(15, 55) * 1000, 0)
        p["min_order_kg"] = random.choice([500, 1000, 2000, 5000])
        p["stock_kg"] = round(random.uniform(1000, 50000), 0)
        p["status"] = random.choice(["active", "active", "active", "discontinued"])
        p["lead_time_days"] = random.randint(3, 14)
    return jsonify({
        "success": True,
        "data": {
            "products": product_list,
            "summary": {
                "total_products": len(product_list),
                "active": len([p for p in product_list if p["status"] == "active"]),
                "categories": len(set(p["category"] for p in product_list)),
                "total_stock_kg": round(sum(p["stock_kg"] for p in product_list), 0),
            },
        }
    })


@app.route("/api/demo/materials", methods=["GET"])
@cached_response
def materials():
    """Raw material stock data"""
    mat_list = [
        {"code": "RM-PPH01", "name": "PP Granule (Homo)", "category": "Resin", "uom": "Kg"},
        {"code": "RM-PPC01", "name": "PP Granule (Copo)", "category": "Resin", "uom": "Kg"},
        {"code": "RM-MBW01", "name": "Masterbatch White", "category": "Additive", "uom": "Kg"},
        {"code": "RM-MBB01", "name": "Masterbatch Black", "category": "Additive", "uom": "Kg"},
        {"code": "RM-UVS01", "name": "UV Stabilizer", "category": "Additive", "uom": "Kg"},
        {"code": "RM-CAS01", "name": "Calcium Stearate", "category": "Additive", "uom": "Kg"},
        {"code": "PM-CT301", "name": "Core Tube 3 inch", "category": "Packaging", "uom": "Pcs"},
        {"code": "PM-CT601", "name": "Core Tube 6 inch", "category": "Packaging", "uom": "Pcs"},
        {"code": "PM-STF01", "name": "Stretch Film", "category": "Packaging", "uom": "Roll"},
        {"code": "PM-PPB01", "name": "PP Band / Strapping", "category": "Packaging", "uom": "Roll"},
        {"code": "PM-LBL01", "name": "Printed Label", "category": "Packaging", "uom": "Pcs"},
        {"code": "SP-BRG01", "name": "Bearing SKF 6205", "category": "Spare Part", "uom": "Pcs"},
        {"code": "SP-BLT01", "name": "V-Belt B68", "category": "Spare Part", "uom": "Pcs"},
        {"code": "SP-FLT01", "name": "Air Filter Element", "category": "Spare Part", "uom": "Pcs"},
    ]
    for i, m in enumerate(mat_list):
        m["id"] = i + 1
        m["stock_qty"] = round(random.uniform(100, 50000), 0)
        m["min_stock"] = round(m["stock_qty"] * random.uniform(0.1, 0.5), 0)
        m["max_stock"] = round(m["stock_qty"] * random.uniform(2, 5), 0)
        m["unit_price"] = round(random.uniform(5, 200) * 1000, 0)
        m["stock_value"] = round(m["stock_qty"] * m["unit_price"], 0)
        m["location"] = random.choice(["Gudang A", "Gudang B", "Gudang C", "Gudang Luar"])
        m["status"] = "low" if m["stock_qty"] < m["min_stock"] else "ok"
        m["last_received"] = (datetime.now() - timedelta(days=random.randint(1, 60))).strftime("%Y-%m-%d")
        m["supplier"] = random.choice(["PT. Chandra Asri", "PT. Tri Polyta", "PT. Polytama", "PT. Lotte Chemical", "CV. Mitra Packaging"])
    return jsonify({
        "success": True,
        "data": {
            "materials": mat_list,
            "summary": {
                "total_materials": len(mat_list),
                "low_stock": len([m for m in mat_list if m["status"] == "low"]),
                "categories": len(set(m["category"] for m in mat_list)),
                "total_value": round(sum(m["stock_value"] for m in mat_list), 0),
            },
            "by_category": [
                {"category": cat, "count": len([m for m in mat_list if m["category"] == cat]), "color": color}
                for cat, color in [("Resin", "#6366f1"), ("Additive", "#14b8a6"), ("Packaging", "#f59e0b"), ("Spare Part", "#ef4444")]
            ],
        }
    })


@app.route("/api/demo/returns", methods=["GET"])
@cached_response
def returns():
    """Customer returns / claims data"""
    return_list = []
    reasons = ["Berat tidak sesuai", "Lebar kurang", "Warna beda", "Sobek/rusak saat kirim", "Kontaminasi", "Elongation tidak standard"]
    for i in range(8):
        qty = round(random.uniform(100, 2000), 0)
        return_list.append({
            "id": f"RET-{3000+i}",
            "sales_order": f"SO-{random.randint(100, 300)}",
            "customer": random.choice(["PT. Maju Bersama", "CV. Abadi Jaya", "PT. Konstruksi Utama", "PT. Agro Makmur", "PT. Graha Perkasa"]),
            "product": random.choice(["Geotextile 200gsm", "Filter Fabric 150gsm", "Agrotextile 100gsm", "Roofing Mat 180gsm"]),
            "qty_kg": qty,
            "reason": random.choice(reasons),
            "date": (datetime.now() - timedelta(days=random.randint(0, 30))).strftime("%Y-%m-%d"),
            "status": random.choice(["pending", "in_progress", "completed", "rejected"]),
            "resolution": random.choice(["Replace", "Credit Note", "Rework", "Pending"]),
            "value": round(qty * random.uniform(15, 45) * 1000, 0),
        })
    return jsonify({
        "success": True,
        "data": {
            "returns": return_list,
            "summary": {
                "total_returns": len(return_list),
                "pending": len([r for r in return_list if r["status"] == "pending"]),
                "completed": len([r for r in return_list if r["status"] == "completed"]),
                "total_value": round(sum(r["value"] for r in return_list), 0),
                "top_reason": max(set(r["reason"] for r in return_list), key=lambda x: sum(1 for r in return_list if r["reason"] == x)),
            },
            "by_reason": [
                {"reason": reason, "count": len([r for r in return_list if r["reason"] == reason]), "color": color}
                for reason, color in zip(reasons[:5], ["#6366f1", "#ef4444", "#f59e0b", "#14b8a6", "#8b5cf6"])
                if any(r["reason"] == reason for r in return_list)
            ],
        }
    })


@app.route("/api/demo/tv-display", methods=["GET"])
@cached_response
def tv_display():
    """TV Display / Production Monitoring Board"""
    machines = generate_machine_data()
    return jsonify({
        "success": True,
        "data": {
            "machines": machines,
            "production_today": {
                "target_tons": 45.0,
                "actual_tons": round(random.uniform(30, 48), 1),
                "achievement_pct": round(random.uniform(70, 105), 1),
            },
            "shift_info": {
                "current_shift": "Shift 2" if 14 <= datetime.now().hour < 22 else ("Shift 3" if datetime.now().hour >= 22 or datetime.now().hour < 6 else "Shift 1"),
                "supervisor": random.choice(["Pak Hendra", "Pak Wahyu", "Pak Rizal"]),
                "start_time": "14:00" if 14 <= datetime.now().hour < 22 else ("22:00" if datetime.now().hour >= 22 or datetime.now().hour < 6 else "06:00"),
            },
            "alerts": [
                {"type": "warning", "message": "MC-03 temperature tinggi (>180°C)", "time": "5 min ago"},
                {"type": "info", "message": "WO-156 completed, memulai WO-157", "time": "12 min ago"},
                {"type": "success", "message": "QC Pass: Batch GT200-0304A", "time": "18 min ago"},
            ],
            "overall_oee": round(sum(m["oee"] for m in machines) / len(machines), 1),
            "running_count": len([m for m in machines if m["status"] == "running"]),
            "total_machines": len(machines),
        }
    })


@app.route("/api/demo/notifications", methods=["GET"])
@cached_response
def notifications():
    """Notifications list"""
    notif_list = [
        {"type": "alert", "title": "Low Stock: PP Granule (Homo)", "message": "Stok PP Granule tinggal 15 ton, segera buat PO.", "module": "Warehouse"},
        {"type": "info", "title": "WO-156 Completed", "message": "Work Order WO-156 (Geotextile 200gsm) telah selesai di MC-01.", "module": "Production"},
        {"type": "warning", "title": "Maintenance Overdue: MC-04", "message": "PM-045 sudah melewati jadwal maintenance preventive.", "module": "Maintenance"},
        {"type": "success", "title": "QC Pass: Batch GT200-0304A", "message": "Inspeksi QC batch GT200-0304A lulus semua parameter.", "module": "Quality"},
        {"type": "info", "title": "PO-287 Approved", "message": "Purchase Order PO-287 telah disetujui oleh Finance Manager.", "module": "Purchasing"},
        {"type": "alert", "title": "Return Request: RET-3002", "message": "PT. Konstruksi Utama mengajukan return 500kg Geotextile 200gsm.", "module": "Sales"},
        {"type": "info", "title": "Shipment Delivered: DO-205", "message": "Delivery Order DO-205 telah diterima oleh PT. Maju Bersama.", "module": "Shipping"},
        {"type": "warning", "title": "OEE Drop: MC-05", "message": "OEE MC-05 turun ke 68%, di bawah target 85%.", "module": "OEE"},
        {"type": "success", "title": "R&D Milestone: RD-003", "message": "Proyek biodegradable nonwoven berhasil melewati phase testing.", "module": "R&D"},
        {"type": "info", "title": "Payroll Processed", "message": "Payroll bulan Februari 2026 telah diproses untuk 187 karyawan.", "module": "HR"},
    ]
    for i, n in enumerate(notif_list):
        n["id"] = i + 1
        n["timestamp"] = (datetime.now() - timedelta(minutes=random.randint(5, 1440))).strftime("%Y-%m-%d %H:%M")
        n["read"] = random.choice([True, False, False])
    return jsonify({
        "success": True,
        "data": {
            "notifications": sorted(notif_list, key=lambda x: x["timestamp"], reverse=True),
            "summary": {
                "total": len(notif_list),
                "unread": len([n for n in notif_list if not n["read"]]),
                "alerts": len([n for n in notif_list if n["type"] == "alert"]),
                "warnings": len([n for n in notif_list if n["type"] == "warning"]),
            },
        }
    })


@app.route("/api/demo/settings", methods=["GET"])
@cached_response
def settings():
    """System settings overview"""
    return jsonify({
        "success": True,
        "data": {
            "company": {
                "name": "PT. Gratia Makmur Sentosa",
                "address": "Jl. Raya Industri No. 88, Kawasan Industri MM2100, Bekasi, Jawa Barat 17520",
                "phone": "+62 21 8998-7654",
                "email": "info@gratia-sentosa.co.id",
                "website": "www.gratia-sentosa.co.id",
                "npwp": "01.234.567.8-012.000",
            },
            "system": {
                "version": "3.5.2",
                "last_updated": "2026-02-28",
                "database": "PostgreSQL 16",
                "server": "Ubuntu 24.04 LTS",
                "timezone": "Asia/Jakarta (WIB)",
                "language": "Bahasa Indonesia",
                "currency": "IDR (Rp)",
                "date_format": "DD/MM/YYYY",
                "backup_schedule": "Daily 02:00 WIB",
                "last_backup": (datetime.now() - timedelta(hours=random.randint(1, 24))).strftime("%Y-%m-%d %H:%M"),
            },
            "users": {
                "total_users": 45,
                "active": 42,
                "roles": [
                    {"role": "Admin", "count": 3},
                    {"role": "Manager", "count": 8},
                    {"role": "Supervisor", "count": 12},
                    {"role": "Operator", "count": 15},
                    {"role": "Viewer", "count": 7},
                ],
            },
            "integrations": [
                {"name": "Email (SMTP)", "status": "connected", "provider": "Google Workspace"},
                {"name": "WhatsApp", "status": "connected", "provider": "Fonnte API"},
                {"name": "Barcode Scanner", "status": "connected", "provider": "Zebra DS2208"},
                {"name": "Weight Scale", "status": "connected", "provider": "AND EK-i Series"},
                {"name": "CCTV/IP Cam", "status": "connected", "provider": "Hikvision"},
                {"name": "Accounting", "status": "disconnected", "provider": "Accurate Online"},
            ],
        }
    })


@app.route("/api/demo/overview", methods=["GET"])
@cached_response
def overview():
    """Combined overview for landing page"""
    return jsonify({
        "success": True,
        "data": {
            "company": "PT. Gratia Makmur Sentosa",
            "system": "Nonwoven Manufacturing ERP",
            "modules": [
                {"id": "dashboard", "name": "Executive Dashboard", "icon": "chart-bar", "status": "active", "description": "Real-time KPI & Analytics"},
                {"id": "sales", "name": "Sales & CRM", "icon": "shopping-cart", "status": "active", "description": "Order & Customer Management"},
                {"id": "production", "name": "Produksi", "icon": "cog", "status": "active", "description": "Work Order & OEE Monitoring"},
                {"id": "quality", "name": "Quality Control", "icon": "shield-check", "status": "active", "description": "Inspeksi & CAPA Management"},
                {"id": "warehouse", "name": "Warehouse", "icon": "building-storefront", "status": "active", "description": "Inventory & Stock Management"},
                {"id": "purchasing", "name": "Purchasing", "icon": "shopping-bag", "status": "active", "description": "PO & Supplier Management"},
                {"id": "finance", "name": "Finance", "icon": "banknotes", "status": "active", "description": "GL, AP, AR & Cost Accounting"},
                {"id": "hr", "name": "HR & Payroll", "icon": "users", "status": "active", "description": "Karyawan, Absensi, Payroll"},
                {"id": "maintenance", "name": "Maintenance", "icon": "wrench", "status": "active", "description": "Preventive & Corrective"},
                {"id": "mrp", "name": "MRP", "icon": "calculator", "status": "active", "description": "Material Requirements Planning"},
                {"id": "shipping", "name": "Shipping", "icon": "truck", "status": "active", "description": "Delivery & Logistics"},
                {"id": "rnd", "name": "R&D", "icon": "beaker", "status": "active", "description": "Research & Development"},
                {"id": "bom", "name": "Bill of Materials", "icon": "document", "status": "active", "description": "BOM & Formula Management"},
                {"id": "oee", "name": "OEE Monitoring", "icon": "chart-bar", "status": "active", "description": "Real-time Equipment Efficiency"},
                {"id": "waste", "name": "Waste Management", "icon": "trash", "status": "active", "description": "Waste Tracking & Recycling"},
                {"id": "packing", "name": "Packing & WIP", "icon": "clipboard", "status": "active", "description": "Packing List & WIP Tracking"},
                {"id": "approval", "name": "Approval Workflow", "icon": "check-circle", "status": "active", "description": "Multi-level Approval System"},
                {"id": "documents", "name": "Document Mgmt", "icon": "document-text", "status": "active", "description": "SOP, WI & Policy Control"},
                {"id": "reports", "name": "Reports", "icon": "document-chart", "status": "active", "description": "Custom Reports & Analytics"},
                {"id": "products", "name": "Products", "icon": "cube", "status": "active", "description": "Product Master Data"},
                {"id": "materials", "name": "Materials", "icon": "archive", "status": "active", "description": "Raw Material Stock"},
                {"id": "returns", "name": "Returns", "icon": "arrow-uturn-left", "status": "active", "description": "Customer Claims & Returns"},
                {"id": "tv", "name": "TV Display", "icon": "tv", "status": "active", "description": "Production Monitoring Board"},
                {"id": "notifications", "name": "Notifications", "icon": "bell", "status": "active", "description": "System Alerts & Notifications"},
                {"id": "settings", "name": "Settings", "icon": "cog", "status": "active", "description": "System Configuration"},
                {"id": "ai", "name": "AI Assistant", "icon": "sparkles", "status": "active", "description": "Smart Analytics & Chatbot"},
            ],
            "stats": {
                "total_modules": 26,
                "api_endpoints": "400+",
                "total_employees": 187,
                "uptime": "99.9%",
            }
        }
    })


if __name__ == "__main__":
    print("=" * 60)
    print("\U0001f3ed ERP DEMO SERVER - PT. Gratia Makmur Sentosa")
    print("=" * 60)
    print(f"\U0001f4e1 Running on http://localhost:5001")
    print(f"\U0001f4ca Total API Endpoints: 26 modules")
    print("=" * 60)
    app.run(debug=True, port=5001, host="0.0.0.0")

