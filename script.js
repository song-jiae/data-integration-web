let studentData = [];

function getStatusClass(status) {
    return "status-" + status;
}

function displayStudents(students) {
    const listDiv = document.getElementById("student-list");
    const countDiv = document.getElementById("student-count");
    
    countDiv.textContent = "총 " + students.length + "명";
    
    if (students.length === 0) {
        listDiv.innerHTML = "<div>해당 조건의 학생이 없습니다.</div>";
        return;
    }
    
    let html = "";
    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const statusClass = getStatusClass(student.status);
        
        html += '<div class="student-card">';
        html += '<div class="student-id">' + student.id + '</div>';
        html += '<div class="student-name">' + student.name + '</div>';
        html += '<div class="student-class">' + student.className + '</div>';
        html += '<div class="student-status ' + statusClass + '">' + student.status + '</div>';
        html += '</div>';
    }
    
    listDiv.innerHTML = html;
}

function filterStudents(status) {
    let result = [];
    
    if (status === "all") {
        result = studentData;
    } else {
        for (let i = 0; i < studentData.length; i++) {
            if (studentData[i].status === status) {
                result.push(studentData[i]);
            }
        }
    }
    
    displayStudents(result);
    
    const buttons = document.querySelectorAll(".filter-btn");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    
    if (status === "all") {
        document.getElementById("btn-all").classList.add("active");
    } else if (status === "출석") {
        document.getElementById("btn-attend").classList.add("active");
    } else if (status === "결석") {
        document.getElementById("btn-absent").classList.add("active");
    } else {
        document.getElementById("btn-late").classList.add("active");
    }
}

document.addEventListener("DOMContentLoaded", function() {
    studentData = [];
    for (let i = 0; i < serverStudents.length; i++) {
        studentData.push({
            id: serverStudents[i].id,
            name: serverStudents[i].name,
            className: serverStudents[i].className,
            status: serverStudents[i].status
        });
    }
    
    displayStudents(studentData);
    
    document.getElementById("btn-all").onclick = function() {
        filterStudents("all");
    };
    
    document.getElementById("btn-attend").onclick = function() {
        filterStudents("출석");
    };
    
    document.getElementById("btn-absent").onclick = function() {
        filterStudents("결석");
    };
    
    document.getElementById("btn-late").onclick = function() {
        filterStudents("지각");
    };
});
