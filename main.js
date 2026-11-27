class Student {


    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.id = id;
        this.name = name;

        this.grades = grades;
        this.attendance = attendance;
    }

    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }

        const checkedGrades = value.map(grade => {

            if (grade === "" || grade === null ||
                grade === undefined) {
                throw new Error("من فضلك أدخل جميع درجات المواد");
            }

            const number = Number(grade);

            if (!Number.isFinite(number) ||
                number < 0 || number > 100) {
                throw new Error("يجب أن تكون الدرجات بين 0 و 100");
            }

            return number;
        });

        this.#grades = checkedGrades;
    }


    get grades() {
        return [...this.#grades];
    }


    set attendance(value) {

        if (value === "" || value === null ||
            value === undefined) {
            throw new Error("من فضلك أدخل نسبة الحضور");
        }

        const number = Number(value);

        if (!Number.isFinite(number) ||
            number < 0 || number > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = number;
    }


    get attendance() {
        return this.#attendance;
    }


    getAverage() {

        const total = this.#grades.reduce(
            (sum, grade) => sum + grade, 0
        );

        return total / this.#grades.length;
    }

   
    getGrade() {

        const average = this.getAverage();

        if (average >= 90) return "A";
        else if (average >= 80) return "B";
        else if (average >= 70) return "C";
        else if (average >= 60) return "D";
        else if (average >= 50) return "E";
        else return "F";
    }

}




const studentsList = [];




const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudent");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");




function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}




addStudentBtn.onclick = function () {

    try {

    
        errorBox.textContent = "";
        errorBox.classList.add("d-none");

    
        const student = new Student(
            studentsList.length + 1,
            studentName.value,
            [
                grade1.value,
                grade2.value,
                grade3.value
            ],
            attendance.value
        );

    
        studentsList.push(student);

    
        studentsBox.innerHTML = studentsList.map(student => `

            <div class="student-item">

                <strong>اسم الطالب:</strong>
                ${escapeHTML(student.name)}

                <br>

                <strong>متوسط الدرجات:</strong>
                ${student.getAverage().toFixed(2)}

                <br>

                <strong>التقدير:</strong>
                ${student.getGrade()}

                <br>

                <strong>نسبة الحضور:</strong>
                ${student.attendance}%

            </div>

        `).join("");

    
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    
        reportBox.innerHTML = "";

    }

    catch (error) {

    
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

};




mercyBtn.onclick = function () {

    
    if (studentsList.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-warning">
                لا يوجد طلاب في النظام حتى الآن.
            </div>
        `;

        return;
    }

    
    const strugglingStudents = studentsList.filter(student => {

        const average = student.getAverage();

        return average >= 40 && average <= 49;

    });


    
    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="report-card">

                <h5>تقرير لجنة الرأفة</h5>

                <p>عدد الطلاب المتعثرين: 0</p>

                <p>لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.</p>

            </div>
        `;

        return;
    }


    
    const updatedStudents = strugglingStudents.map(student => {

        return {

            name: student.name,

            oldAverage: student.getAverage(),

            newAverage: student.getAverage() + 5

        };

    });


    
    const totalAverages = updatedStudents.reduce(
        (sum, student) => sum + student.newAverage, 0
    );


    
    const finalAverage = totalAverages / updatedStudents.length;


    
    reportBox.innerHTML = `

        <div class="report-card">

            <h5>التقرير النهائي للجنة الرأفة</h5>

            <hr>

            <p>
                <strong>عدد الطلاب المتعثرين:</strong>
                ${updatedStudents.length}
            </p>

            <h6>أسماء الطلاب ونتائجهم بعد الرأفة:</h6>

            <ul>
                ${updatedStudents.map(student => `

                    <li>
                        ${escapeHTML(student.name)}
                        - المتوسط قبل الرأفة:
                        ${student.oldAverage.toFixed(2)}
                        - المتوسط بعد الرأفة:
                        ${student.newAverage.toFixed(2)}
                    </li>

                `).join("")}
            </ul>

            <hr>

            <h5>
                المتوسط العام بعد الرأفة:
                ${finalAverage.toFixed(2)}
            </h5>

        </div>

    `;

};