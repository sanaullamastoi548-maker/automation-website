/* ==========================================
   AUTO-006
   ADMIN DASHBOARD
   PART 3
========================================== */

console.log("🚀 Admin Dashboard Loaded");

/* ==========================================
   GOOGLE APPS SCRIPT URL
========================================== */

const apiURL =
"https://script.google.com/macros/s/AKfycbwytgOvmmnEtRp_BTF6_O6N4YlVbUl0yVsuRboVdtzM8xrJga5IEHVF7i9BuzUlhwtQ/exec";
/* ==========================================
   DASHBOARD ELEMENTS
========================================== */

const totalRequests =
document.getElementById("totalRequests");

const pendingCount =
document.getElementById("pendingCount");

const startedCount =
document.getElementById("startedCount");

const developmentCount =
document.getElementById("developmentCount");

const testingCount =
document.getElementById("testingCount");

const deliveredCount =
document.getElementById("deliveredCount");

const cancelledCount =
document.getElementById("cancelledCount");

/* ==========================================
   LOAD DASHBOARD
========================================== */
window.addEventListener("load",function(){

    console.log("✅ Dashboard Ready");

    loadDashboard();

    loadRequests();

});


/* ==========================================
   LOAD DASHBOARD DATA
========================================== */

function loadDashboard(){

    console.log("📊 Loading Dashboard...");

    fetch(apiURL + "?action=getDashboard")

    .then(response => response.json())

    .then(data => {

        if(!data.success){

            console.log("Dashboard Error");

            return;

        }

        totalRequests.innerText = data.total;

        pendingCount.innerText = data.pending;

        startedCount.innerText = data.started;

        developmentCount.innerText = data.development;

        testingCount.innerText = data.testing;

        deliveredCount.innerText = data.delivered;

        cancelledCount.innerText = data.cancelled;

        console.log("✅ Dashboard Updated");

    })

    .catch(function(error){

        console.error(error);

    });

}

/* ==========================================
   AUTO REFRESH DASHBOARD
========================================== */

setInterval(function(){

    loadDashboard();

    loadRequests();

},10000);

/* ==========================================
AUTO-007
LOAD REQUESTS TABLE
========================================== */

function loadRequests(){

    fetch(apiURL + "?action=getRequests")

    .then(response => response.json())

    .then(data => {

        if(!data.success){

            return;

        }

        const tbody = document.getElementById("requestsBody");

        tbody.innerHTML = "";

        data.requests.forEach(function(item){

            let statusClass = item.status.toLowerCase();

            if(item.status === "Received"){
                statusClass = "pending";
            }

            tbody.innerHTML += `

            <tr>

                <td>${item.requestId}</td>

                <td>${item.client}</td>

                <td>${item.service}</td>

                <td>

                    <span class="status-badge ${statusClass}">

                        ${item.status}

                    </span>

                </td>

                <td>${item.date}</td>

                <td>

                    <button class="action-btn" onclick="changeStatus('${item.requestId}')">
              ✏ Edit
             </button>

                </td>

            </tr>

            `;

        });

    })

    .catch(function(error){

        console.log(error);

    });

}

// ==========================================
// AUTO-008
// CHANGE STATUS
// ==========================================

function changeStatus(requestId) {

    const newStatus = prompt(
        "Enter New Status:\n\nPending\nStarted\nDevelopment\nTesting\nDelivered\nCancelled"
    );

    if (!newStatus) return;

    fetch("https://script.google.com/macros/s/AKfycbwytgOvmmnEtRp_BTF6_O6N4YlVbUl0yVsuRboVdtzM8xrJga5IEHVF7i9BuzUlhwtQ/exec", {

        method: "POST",

        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },

        body:
            "action=updateStatus" +
            "&requestId=" + encodeURIComponent(requestId) +
            "&status=" + encodeURIComponent(newStatus)

    })

    .then(response => response.json())

    .then(data => {

        if (data.success) {

            alert("✅ Status Updated Successfully");

            loadDashboard();
            loadRequests();

        } else {

            alert("❌ Update Failed");

        }

    })

    .catch(error => {

        console.log(error);

        alert("❌ Server Error");

    });
