async function api(path, options = {}) {
const res = await fetch(path, {
credentials: "include",
headers: { "Content-Type": "application/json" },
...options,
});
if (!res.ok) {
let err = {};
try { err = await res.json(); } catch {}
throw new Error(err.kļūda || "Kļūda pieprasījumā");
}
return res.json();
}


document.getElementById("login-btn").addEventListener("click", async () => {
const username = document.getElementById("username").value;
const password = document.getElementById("password").value;
const errorBlock = document.getElementById("login-error");


try {
const data = await api("/api/login", {
method: "POST",
body: JSON.stringify({ username, password }),
});
errorBlock.textContent = "";
document.getElementById("login-block").style.display = "none";
document.getElementById("app").style.display = "block";
document.getElementById("role-label").textContent = data.role;
loadAll();
} catch (e) {
errorBlock.textContent = e.message;
}
});


document.getElementById("logout-btn").addEventListener("click", async () => {
await api("/api/logout", { method: "POST" });
location.reload();
});


async function loadRooms() {
const rooms = await api("/api/rooms");
const div = document.getElementById("rooms-list");
div.innerHTML = rooms.map(r => `Kabīne ${r.number}, stāvs ${r.floor}, ${r.area} m²`).join("<br>");
}


async function loadContracts() {
const contracts = await api("/api/contracts");
const div = document.getElementById("contracts-list");
div.innerHTML = contracts.map(c => `Līgums ${c.contract_number || c.id}, nomnieks: ${c.tenant_name}, kabīne ${c.room_number}, īre: ${c.monthly_rent}`).join("<br>");
}


async function loadDebts() {
const debts = await api("/api/debts");
const div = document.getElementById("debts-list");
div.innerHTML = debts.map(d => `${d.tenant_name} (līg. ${d.contract_number || d.contract_id}): aprēķins ${d.billed}, samaksāts ${d.paid}, parāds ${d.debt}`).join("<br>");
}


async function loadFinanceSummary() {
const f = await api("/api/finance/summary");
const div = document.getElementById("finance-summary");
div.innerHTML = `
Ieņēmumi: ${f.ieņēmumi}<br>
Izdevumi: ${f.izdevumi}<br>
Peļņa: ${f.peļņa}<br>
Rentabilitāte: ${f.rentabilitāte_proc == null ? "-" : f.rentabilitāte_proc.toFixed(2) + "%"}
`;
}


async function loadAll() {
await Promise.all([
loadRooms(),
loadContracts(),
loadDebts(),
loadFinanceSummary(),
]);
}