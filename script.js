function saveData() {

    const fields = [
        document.getElementById('fname'),
        document.getElementById('lname'),
        document.getElementById('idnumber'),
        document.getElementById('position'),
        document.getElementById('jobrate'),
        document.getElementById('workdays')
    ];

    for (let i = 0; i < fields.length; i++) {
        if (fields[i].value.trim() === "") {
            alert("Please fill in all the fields.");
            fields[i].focus();
            
            return;
        }
    }
    alert("All fields are filled! Proceeding with save...");


    let fname = document.getElementById("fname").value;
    let mname = document.getElementById("mname").value;
    let lname = document.getElementById("lname").value;
    let idnumber = document.getElementById("idnumber").value;
    let position = document.getElementById("position").value;
    let jobrate = document.getElementById("jobrate").value;
    let workdays = document.getElementById("workdays").value;

    sessionStorage.setItem("fname", fname);
    sessionStorage.setItem("mname", mname);
    sessionStorage.setItem("lname", lname);
    sessionStorage.setItem("idnumber", idnumber);
    sessionStorage.setItem("position", position);
    sessionStorage.setItem("jobrate", jobrate);
    sessionStorage.setItem("workdays", workdays);

    window.location.href = "display.html";
}

let fname = sessionStorage.getItem("fname");
let mname = sessionStorage.getItem("mname");
let lname = sessionStorage.getItem("lname");
let idnumber = sessionStorage.getItem("idnumber");
let position = sessionStorage.getItem("position");
let jobrate = parseFloat(sessionStorage.getItem("jobrate"));
let workdays = parseInt(sessionStorage.getItem("workdays"));

let grossPay = jobrate * workdays;

let sss = grossPay * 0.05;
let pagibig = grossPay * 0.03;
let philhealth = grossPay * 0.02;
let tax = grossPay * 0.05;

let totalDeductions = sss + pagibig + philhealth + tax;

let netPay = grossPay - totalDeductions;

if (!mname || mname.trim() === "") {
    mname = "N/A";
    document.getElementById("fullname").textContent = lname + ", " + fname + " " + mname;
} else {
    document.getElementById("fullname").textContent = lname + ", " + fname + " " + mname[0] + ". ";
}

document.getElementById("idnumber").textContent = idnumber;
document.getElementById("position").textContent = position;
document.getElementById("jobrate").textContent = jobrate.toFixed(2);
document.getElementById("workdays").textContent = workdays;

document.getElementById("grosspay").textContent = grossPay.toFixed(2);
document.getElementById("sss").textContent = sss.toFixed(2);
document.getElementById("pagibig").textContent = pagibig.toFixed(2);
document.getElementById("philhealth").textContent = philhealth.toFixed(2);
document.getElementById("tax").textContent = tax.toFixed(2);
document.getElementById("totaldeductions").textContent = totalDeductions.toFixed(2);
document.getElementById("netpay").textContent = netPay.toFixed(2);