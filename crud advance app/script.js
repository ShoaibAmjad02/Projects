// Selecting elements from the DOM
let form = document.getElementById("form");
let textInput = document.getElementById("textInput");
let dateInput = document.getElementById("dateInput");
let timeInput = document.getElementById("timeInput");
let periodInput = document.getElementById("periodInput");
let textarea = document.getElementById("textarea");
let msg = document.getElementById("msg");
let msg1 = document.getElementById("msg1");
let tasksContainer = document.getElementById("tasks");
let add = document.getElementById("add");


// Event listener for form submission
form.addEventListener("submit", (e) => {
    e.preventDefault();
    formValidation();
});

// Form validation function
let formValidation = () => {
    if (textInput.value.trim() === "") {
        msg.innerHTML = "Please enter the task name.";
        msg1.innerHTML = "";
    } else {
        msg1.innerHTML = "Form has been submitted.";
        msg.innerHTML = "";
        acceptData();
        add.setAttribute("data-bs-dismiss", "modal");
        add.click();
    }
};

// Array to store tasks data
let data = [];

// Function to accept data from the form
let acceptData = () => {
    data.push({
        text: textInput.value.trim(),//functions: trim() - Removes whitespace or other predefined characters from the left side of a string.
        date: dateInput.value,
        time: timeInput.value,
        period: periodInput.value,
        description: textarea.value.trim(),
    });

    localStorage.setItem("data", JSON.stringify(data));

    createTasks();
};

// Function to create tasks from stored data
let createTasks = () => {
    tasksContainer.innerHTML = "";
    data.forEach((task, index) => {
        tasksContainer.innerHTML += `
            <div id="task-${index}" class="task">
                <span class="fw-bold">${task.text}</span>
                <span class="small text-secondary">${task.date} ${task.time} ${task.period}</span>
                <p>${task.description}</p>
                <span class="options">
                    <i onClick="editTask(this)" data-bs-toggle="modal" data-bs-target="#form" class="fas fa-edit"></i>
                    <i onClick="deleteTask(this)" class="fas fa-trash-alt"></i>
                </span>
            </div>`;
    });

    resetForm();
};

// Function to delete a task
let deleteTask = (elem) => {
    let taskId = elem.parentElement.parentElement.id;
    elem.parentElement.parentElement.remove();
    data.splice(taskId, 1);
    localStorage.setItem("data", JSON.stringify(data));
};

// Function to edit a task
let editTask = (elem) => {
    let selectedTask = elem.parentElement.parentElement;

    textInput.value = selectedTask.querySelector(".fw-bold").textContent;
    let dateTimePeriod = selectedTask.querySelector(".text-secondary").textContent.split(' ');
    dateInput.value = dateTimePeriod[0];
    timeInput.value = dateTimePeriod[1];
    periodInput.value = dateTimePeriod[2];
    textarea.value = selectedTask.querySelector("p").textContent;

    deleteTask(elem);
};

// Function to reset the form after submission
let resetForm = () => {
    textInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
    periodInput.value = "AM";
    textarea.value = "";
};



// Function to get current AM/PM period
let getCurrentPeriod = () => {
    let currentHour = new Date().getHours();
    return currentHour >= 12 ? "PM" : "AM";
};

// Initial setup on page load
(() => {
    data = JSON.parse(localStorage.getItem("data")) || [];
    createTasks();
    checkAlarms(); // Check for alarms on initial load
})();

