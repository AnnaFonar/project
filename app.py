from flask import send_from_directory

@app.route("/")
def serve_frontend():
    return send_from_directory("static", "index.html")

from flask import Flask, request, jsonify, session
with get_db() as db:
cur = db.execute("SELECT * FROM contracts")
contracts = cur.fetchall()


for c in contracts:
start = datetime.date.fromisoformat(c["start_date"])
months = (today.year - start.year) * 12 + (today.month - start.month) + 1
billed = months * c["monthly_rent"]


cur_pay = db.execute(
"SELECT COALESCE(SUM(amount), 0) AS paid FROM payments WHERE contract_id = ?",
(c["id"],),
)
paid = cur_pay.fetchone()["paid"]
debt = billed - paid


debts.append(
{
"contract_id": c["id"],
"tenant_name": c["tenant_name"],
"contract_number": c["contract_number"],
"billed": billed,
"paid": paid,
"debt": debt,
}
)


return jsonify(debts)




# =====================
# FINANCE SUMMARY
# =====================
@app.route("/api/finance/summary", methods=["GET"])
@require_login
def finance_summary():
with get_db() as db:
cur = db.execute("SELECT COALESCE(SUM(amount), 0) AS income FROM payments")
income = cur.fetchone()["income"]
cur = db.execute("SELECT COALESCE(SUM(amount), 0) AS cost FROM expenses")
cost = cur.fetchone()["cost"]


profit = income - cost
profitability = (profit / cost * 100) if cost > 0 else None


return jsonify({
"ieņēmumi": income,
"izdevumi": cost,
"peļņa": profit,
"rentabilitāte_proc": profitability,
})




if __name__ == "__main__":
app.run(debug=True)