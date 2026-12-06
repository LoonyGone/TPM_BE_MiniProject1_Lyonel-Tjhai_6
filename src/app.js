import { Fee } from "./utils/helpers.js";
import { simulateServerDelay } from "./utils/asyncSim.js";
import { renderLogs } from "./ui/render.js";
import { setStatus } from "./ui/render.js";
import { addEntry, logs, totalRevenue } from "./data/state.js";

const form = document.getElementById("parking-form");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => { 
    event.preventDefault();

const plate = document.getElementById("plate").value.trim().toUpperCase(); // plat diambil, hilangin trailing/leading space and \n, kapitalin semuanya
const vehicleType = document.getElementById("vehicle-type").value;          // ...ya, motor/mobil.
const hours = Number(document.getElementById("hours").value);               // damn, casti- LAH BISA COMMENT PAKAI ITU JUGA? 
//                                                                          ^ (comment pertama btw)

const fee = Fee(vehicleType, hours);

submitBtn.disabled = true;
setStatus("Processing ticket...");
await simulateServerDelay(600);

const summary = `${plate} - ${vehicleType} [${hours}h] - Rp${fee.toLocaleString("id-ID")}`;
addEntry(summary, fee);
renderLogs(logs, totalRevenue);

setStatus("Ticket logged!");
submitBtn.disabled = true;
form.reset();
});

