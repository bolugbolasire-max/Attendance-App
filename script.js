let present = 0;
let absent = 0;

function addAttendance() {
    const studentName = document.getElementById("studentName").value.trim();
    const status = document.getElementById("attendanceStatus").value;
    const table = document.getElementById("attendanceTable");

    if (studentName === "") {
        alert("Please enter the student's name.");
        return;
    }

    const row = table.insertRow();

    const nameCell = row.insertCell(0);
    const statusCell = row.insertCell(1);

    nameCell.textContent = studentName;
    statusCell.textContent = status;

    if (status === "Present") {
        statusCell.style.color = "#22c55e";
        present++;
    } else {
        statusCell.style.color = "#ef4444";
        absent++;
    }

    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;

    document.getElementById("studentName").value = "";
}

function searchStudent() {
    const input = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#attendanceTable tr");

    rows.forEach(row => {
        const student = row.cells[0].textContent.toLowerCase();

        if (student.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}