// ₹5 Crore limit
const MAX_LIMIT = 50000000;

// ONE USER WITH 10 ACCOUNTS
const users = {
    sam: {
        password: "Sam@203",
        accounts: [
            { bank: "SBI", accNo: "085296374121", balance: 1724681 },
            { bank: "HDFC Bank", accNo: "2583691470", balance: 38077959 },
            { bank: "ICICI Bank", accNo: "74196385208", balance: 3571607 },
            { bank: "Axis Bank", accNo: "014725836920", balance: 32378018 },
            { bank: "Kotak Mahindra Bank", accNo: "071020032202", balance: 53165365 },
            { bank: "AUBL", accNo: "3692581476", balance: 2379569 },
            { bank: "HDFC Bank", accNo: "78945632108", balance: 35781987 },
            { bank: "HDFC Bangalore", accNo: "74185296302", balance: 39431009 },
            { bank: "Samarth HDFC", accNo: "5020047488047", balance: 8687337 },
            { bank: "Kotak Mahindra Bank", accNo: "98765432108", balance: 587416 }
        ]
    }
};

// LOGIN
function login() {
    let u = username.value;
    let p = password.value;

    if (users[u] && users[u].password === p) {
        localStorage.setItem("user", u);
        localStorage.setItem("accountIndex", 0);
        localStorage.setItem("balance", users[u].accounts[0].balance);
        localStorage.setItem("history", JSON.stringify([]));
        window.location.href = "dashboard.html";
    } else {
        loginMsg.innerText = "Invalid login";
    }
}

// DASHBOARD INIT
window.onload = function () {
    if (!location.pathname.includes("dashboard")) return;

    let user = localStorage.getItem("user");
    if (!user) return;

    let index = Number(localStorage.getItem("accountIndex")) || 0;

    let accSel = document.getElementById("accountSelect");
    let fromSel = document.getElementById("fromAccount");
    let toSel = document.getElementById("toAccount");

    accSel.innerHTML = fromSel.innerHTML = toSel.innerHTML = "";

    users[user].accounts.forEach((a, i) => {
        let o1 = new Option(a.bank + " - " + a.accNo, i);
        let o2 = new Option(a.bank + " - " + a.accNo, i);
        let o3 = new Option(a.bank + " - " + a.accNo, i);
        accSel.add(o1); fromSel.add(o2); toSel.add(o3);
    });

    accSel.value = index;
    showAccount(index);
};

// SWITCH ACCOUNT
function switchAccount() {
    let index = Number(accountSelect.value);
    localStorage.setItem("accountIndex", index);
    localStorage.setItem("history", JSON.stringify([]));
    showAccount(index);
}

function showAccount(index) {
    let user = localStorage.getItem("user");
    let acc = users[user].accounts[index];
    bankName.innerText = acc.bank;
    accNo.innerText = acc.accNo;
    localStorage.setItem("balance", acc.balance);
    updateUI();
}

// TRANSACTIONS
function deposit() { updateBalance(Number(amount.value), "Deposit"); }
function withdraw() { updateBalance(-Number(amount.value), "Withdraw"); }
function neft() { updateBalance(-Number(transferAmt.value), "NEFT"); }
function rtgs() { updateBalance(-Number(transferAmt.value), "RTGS"); }

function updateBalance(amt, label) {
    let user = localStorage.getItem("user");
    let index = Number(localStorage.getItem("accountIndex"));
    let acc = users[user].accounts[index];

    if (acc.balance + amt < 0) return alert("Insufficient balance");
    if (acc.balance + amt > MAX_LIMIT) return alert("₹5 Crore limit exceeded");

    acc.balance += amt;
    localStorage.setItem("balance", acc.balance);

    let h = JSON.parse(localStorage.getItem("history"));
    let txn = "TXN" + Math.floor(Math.random() * 10000000);
    let date = new Date().toLocaleString("en-IN");

    h.unshift(`${label} ₹${Math.abs(amt)} | ${txn} | ${date}`);
    localStorage.setItem("history", JSON.stringify(h));
    updateUI();
}

// INTERNAL TRANSFER
function internalTransfer() {
    let user = localStorage.getItem("user");
    let from = Number(fromAccount.value);
    let to = Number(toAccount.value);
    let amt = Number(internalAmt.value);

    if (from === to) return alert("Same account selected");

    let a = users[user].accounts[from];
    let b = users[user].accounts[to];

    if (a.balance < amt) return alert("Insufficient balance");
    if (b.balance + amt > MAX_LIMIT) return alert("Target exceeds limit");

    a.balance -= amt;
    b.balance += amt;

    alert("Internal transfer successful");
    showAccount(Number(localStorage.getItem("accountIndex")));
}

// UI UPDATE
function updateUI() {
    balance.innerText = localStorage.getItem("balance");
    history.innerHTML = "";
    JSON.parse(localStorage.getItem("history")).forEach(t => {
        let li = document.createElement("li");
        li.textContent = t;
        history.appendChild(li);
    });
}
