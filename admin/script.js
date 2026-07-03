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
"https://YOUR_WEB_APP_URL_HERE";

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
   AUTO LOAD
========================================== */

window.addEventListener("load",function(){

    loadDashboard();

});

/* ==========================================
   AUTO REFRESH DASHBOARD
========================================== */

setInterval(function(){

    loadDashboard();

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

                    <button class="action-btn">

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
