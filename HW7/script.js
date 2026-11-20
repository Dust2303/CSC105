const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// Adds a new task
function addTask() {
    const taskText = taskInput.value.trim();

    // Do not add an empty task
    if (taskText === "") {
        return;
    }

    // Create a new list item
    const listItem = document.createElement("li");

    // Create the task text
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;
    taskSpan.classList.add("task-text");

    // Create the complete button
    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    completeButton.addEventListener("click", function() {
        listItem.classList.toggle("completed");

        if (listItem.classList.contains("completed")) {
            completeButton.textContent = "Undo";
        } else {
            completeButton.textContent = "Complete";
        }
    });

    // Create the remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-button");

    removeButton.addEventListener("click", function() {
        listItem.remove();
        updateEmptyMessage();
    });

    // Add everything to the list item
    listItem.appendChild(taskSpan);
    listItem.appendChild(completeButton);
    listItem.appendChild(removeButton);

    // Add the task to the page
    taskList.appendChild(listItem);

    // Clear the input box
    taskInput.value = "";
    taskInput.focus();

    updateEmptyMessage();
}

// Shows a message when there are no tasks
function updateEmptyMessage() {
    if (taskList.children.length === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }
}

// Add a task when the form is submitted
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    addTask();
});