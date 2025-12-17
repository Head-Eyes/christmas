/**
 * @typedef {{what:string,who1:string,shift1:string,who2?:string,shift2?:string}} RowData
 */
const l = [
    {what:"Logisztika",who1:"Kovács Máté",shift1:"Délelöttös",who2:"Kovács József",shift2:"Délutános"},
    {what:"Könyvelés",who1:"Szabó Anna",shift1:"Éjszakai"},
    {what:"Játékfejlesztés",who1:"Varga Péter",shift1:"Délutános",who2:"Nagy Eszter",shift2:"Éjszakai"}
];
 
const e = document.createElement("div");
e.id = "jssection";
document.body.appendChild(e);
 
const t = document.createElement("table");
e.appendChild(t);
e.classList.add("hide");
 
const n = document.createElement("thead");
t.appendChild(n);
const a = document.createElement("tr");
n.appendChild(a);
["Osztály","Manó","Műszak"].forEach(text => {
    const th = document.createElement("th");
    th.innerText = text;
    a.appendChild(th);
});
 
const d = document.createElement("tbody");
d.id = "jstbody";
t.appendChild(d);



const i = document.createElement("form");
i.id = "jsform";
e.appendChild(i);

const btn = document.createElement("button");
btn.type = "submit";
btn.innerText = "Felvétel";
i.appendChild(btn);

// Form mezők egyetlen ciklussal
["osztaly:Osztály","mano1:Manó 1","muszak1:Manó 1 műszak","masodikmano:Két manót veszek fel","mano2:Manó 2","muszak2:Manó 2 műszak"]
.forEach(field => {
    const [id,label] = field.split(':');
    createFormElement(i, id, label, id === "masodikmano" ? "checkbox" :
                     id.includes("muszak") ? "select" : "text");
});
 
function createFormElement(form, id, label, type = "text") {
    const div = document.createElement("div");
    const lbl = document.createElement("label");
    lbl.innerText = label;
    lbl.htmlFor = id;
   
    let input;
    if (type === "checkbox") {
        input = document.createElement("input");
        input.type = "checkbox";
        div.append(input, lbl);
    } else if (type === "select") {
        input = document.createElement("select");
        input.id = id;
        ["","Délelöttös","Délutános","Éjszakai"].forEach(opt => {
            const option = document.createElement("option");
            option.value = opt || "";
            option.innerText = opt || "Válassz!";
            input.appendChild(option);
        });
        div.append(lbl, input);
    } else {
        input = document.createElement("input");
        input.id = id;
        div.append(lbl, input);
    }
   
    const error = document.createElement("span");
    error.className = "error";
    div.appendChild(error);
    form.appendChild(div);
}
 
function renderTbody(data) {
    const tbodyEl = document.getElementById("jstbody");
    tbodyEl.innerHTML = "";
    data.forEach(row => {
        const tr1 = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.innerText = row.what;
        tr1.appendChild(td1);
        const td2 = document.createElement("td");
        td2.innerText = row.who1;
        tr1.appendChild(td2);
        const td3 = document.createElement("td");
        td3.innerText = row.shift1;
        tr1.appendChild(td3);
        tbodyEl.appendChild(tr1);
       
        if (row.who2 && row.shift2) {
            td1.rowSpan = 2;
            const tr2 = document.createElement("tr");
            const td4 = document.createElement("td");
            td4.innerText = row.who2;
            tr2.appendChild(td4);
            const td5 = document.createElement("td");
            td5.innerText = row.shift2;
            tr2.appendChild(td5);
            tbodyEl.appendChild(tr2);
        }
    });
}
 
i.addEventListener("submit", function(e) {
    e.preventDefault();
    const formEl = e.target;
    formEl.querySelectorAll('.error').forEach(el => el.innerText = '');
   
    const values = {};
    formEl.querySelectorAll('input,select').forEach(input => {
        values[input.id] = input.value;
    });
   
    if (!values.osztaly || !values.mano1 || !values.muszak1) return;
   
    const newRow = {
        what: values.osztaly,
        who1: values.mano1,
        shift1: values.muszak1
    };
   
    if (formEl.querySelector("#masodikmano").checked && values.mano2 && values.muszak2) {
        newRow.who2 = values.mano2;
        newRow.shift2 = values.muszak2;
    }
   
    l.push(newRow);
    renderTbody(l);
    formEl.reset();
});
 
document.getElementById("masodikmano").addEventListener("change", function() {
    const show = this.checked;
    ["mano2","muszak2"].forEach(id => {
        const el = document.getElementById(id)?.closest("div");
        if (el) el.style.display = show ? "" : "none";
    });
});
 
renderTbody(l);