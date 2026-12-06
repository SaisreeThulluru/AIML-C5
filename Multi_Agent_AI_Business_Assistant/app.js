const $ = (id) => document.getElementById(id);
const agents = ["coordinator","research","analyst","planner","executor","quality"];
const labels = ["Orchestrator Agent","Research Agent","Analysis Agent","Planning Agent","Execution Agent","Quality & Report Agent"];
let busy = false;
function log(title, detail) {
  const item = document.createElement("div"); item.className = "log-entry";
  item.innerHTML = `<span class="log-dot"></span><div><b></b><small></small></div><time>NOW</time>`;
  item.querySelector("b").textContent = title; item.querySelector("small").textContent = detail;
  $("activityLog").prepend(item);
}
function setAgent(index, state) {
  const row = document.querySelector(`[data-agent="${agents[index]}"]`);
  row.classList.remove("active","done"); if(state !== "ready") row.classList.add(state);
  row.querySelector(".status").textContent = state === "active" ? "Working…" : state === "done" ? "Completed" : "Ready";
}
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
function buildOutput(request, department, priority) {
  const topic = request.trim().replace(/[.!?]+$/,"") || "the business request";
  $("outputSummary").textContent = `${department} • ${priority} priority • Demo result`;
  $("summaryText").textContent = `The agent team reviewed “${topic}” and organized the work into a practical business response. The recommended approach is to validate the available information, focus on the highest-value opportunities, assign clear owners and track measurable results.`;
  const tasks = [
    "Confirm the objective, scope, stakeholders and success measures.",
    "Gather reliable business data and document assumptions or gaps.",
    "Compare options using impact, effort, cost and risk.",
    "Prioritize the highest-value actions and assign an owner and deadline.",
    "Review the deliverables with a human decision-maker before execution."
  ];
  $("actionList").innerHTML = ""; tasks.forEach(t => { const li=document.createElement("li"); li.textContent=t; $("actionList").appendChild(li); });
  $("riskText").textContent = "Opportunity: faster coordination and consistent reporting. Risks to validate: incomplete or outdated source data, unsupported assumptions, privacy requirements and actions that need human approval.";
  $("emptyState").classList.add("hidden"); $("outputContent").classList.remove("hidden");
}
async function run() {
  if (busy) return;
  const request = $("request").value.trim();
  if (!request) { $("request").focus(); $("request").placeholder = "Please enter a business request first."; return; }
  busy = true; $("submitRequest").disabled = true; $("runDemo").disabled = true;
  $("emptyState").classList.remove("hidden"); $("outputContent").classList.add("hidden");
  agents.forEach((_,i)=>setAgent(i,"ready"));
  log("New workflow received", `${$("department").value} • ${$("priority").value}`);
  for (let i=0;i<agents.length;i++) {
    setAgent(i,"active"); log(`${labels[i]} started`, ["Breaking the request into tasks.","Preparing research scope and information needs.","Evaluating business considerations.","Creating a prioritized plan.","Preparing execution-ready deliverables.","Validating and assembling the final report."][i]);
    await wait(650);
    setAgent(i,"done");
  }
  buildOutput(request,$("department").value,$("priority").value);
  log("Workflow completed","Sample report generated. Review before taking action.");
  $("submitRequest").disabled = false; $("runDemo").disabled = false; busy = false;
}
$("submitRequest").addEventListener("click",run);
$("runDemo").addEventListener("click",run);
$("resetDemo").addEventListener("click",()=>{
  if(busy)return;
  agents.forEach((_,i)=>setAgent(i,"ready"));
  $("emptyState").classList.remove("hidden"); $("outputContent").classList.add("hidden");
  $("activityLog").innerHTML = ""; log("System reset","Agent team is ready for a new request.");
});
$("copyOutput").addEventListener("click",async()=>{
 const text = `MULTI-AGENT AI BUSINESS ASSISTANT\n${$("outputSummary").textContent}\n\nEXECUTIVE SUMMARY\n${$("summaryText").textContent}\n\nACTION PLAN\n${[...$("actionList").children].map((x,i)=>`${i+1}. ${x.textContent}`).join("\n")}\n\nRISK & OPPORTUNITY\n${$("riskText").textContent}`;
 try { await navigator.clipboard.writeText(text); $("copyOutput").textContent="Copied ✓"; setTimeout(()=>$("copyOutput").textContent="Copy report",1600); }
 catch { $("copyOutput").textContent="Copy unavailable"; }
});
