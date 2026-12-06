export function renderLogs(logs, totalRevenue) {
    const listEl = document.getElementById("ticket-list");
    const totalEl = document.getElementById("total-revenue");

    listEl.innerHTML = "";

    for (let i = 0; i < logs.length; i++) {
        const li = document.createElement("li");
        li.textContent = logs[i];
        listEl.appendChild(li);
    }

    totalEl.textContent = `Total revenue: Rp ${totalRevenue.toLocaleString("id-ID")}`;
}

export function setStatus (message) {
    document.getElementById("status-msg").textContent = message;
}