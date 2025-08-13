let homeworkData = {};

function joinClass() {
    const classCode = document.getElementById("classCode").value.trim();
    if (!classCode) {
        alert("Please enter a class code!");
        return;
    }
    document.getElementById("homeworkSection").style.display = "block";
    loadHomework(classCode);
}

function addHomework() {
    const classCode = document.getElementById("classCode").value.trim();
    const homeworkText = document.getElementById("homeworkInput").value.trim();

    if (!homeworkText) {
        alert("Please enter homework!");
        return;
    }

    if (!homeworkData[classCode]) {
        homeworkData[classCode] = [];
    }

    homeworkData[classCode].push(homeworkText);
    saveHomework();
    displayHomework(classCode);
    document.getElementById("homeworkInput").value = "";
}

function deleteHomework(index) {
    const classCode = document.getElementById("classCode").value.trim();
    homeworkData[classCode].splice(index, 1);
    saveHomework();
    displayHomework(classCode);
}

function saveHomework() {
    localStorage.setItem("homeworkData", JSON.stringify(homeworkData));
}

function loadHomework(classCode) {
    const savedData = localStorage.getItem("homeworkData");
    if (savedData) {
        homeworkData = JSON.parse(savedData);
    }
    displayHomework(classCode);
}

function displayHomework(classCode) {
    const list = document.getElementById("homeworkList");
    list.innerHTML = "";
    if (homeworkData[classCode]) {
        homeworkData[classCode].forEach((task, index) => {
            const li = document.createElement("li");
            li.innerHTML = `${task} <button class="delete-btn" onclick="deleteHomework(${index})">❌</button>`;
            list.appendChild(li);
        });
    }
}
