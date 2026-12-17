
// =========================================
// THE STUDENT HANDBOOK
// Shared JavaScript file
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // -------------------------------------
    // 1. AUTOMATIC FOOTER YEAR
    // -------------------------------------

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // -------------------------------------
    // 2. MOBILE NAVIGATION MENU
    // -------------------------------------

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });
    }


    // -------------------------------------
    // 3. DARK MODE
    // -------------------------------------

    const themeButtons = document.querySelectorAll(".theme-toggle");

    function updateTheme(isDark) {

        document.body.classList.toggle("dark-mode", isDark);

        themeButtons.forEach(function (button) {
            button.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";
            button.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );
        });
    }

    // Remember the visitor's theme choice.
    let darkMode = false;

    try {
        darkMode = localStorage.getItem("handbook-theme") === "dark";
    } catch (error) {
        darkMode = false;
    }

    updateTheme(darkMode);

    themeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            darkMode = !document.body.classList.contains("dark-mode");

            updateTheme(darkMode);

            try {
                localStorage.setItem(
                    "handbook-theme",
                    darkMode ? "dark" : "light"
                );
            } catch (error) {
                // Dark mode still works if storage is unavailable.
            }
        });
    });


    // -------------------------------------
    // 4. STUDY CHECKLIST
    // -------------------------------------

    const taskForm = document.querySelector("#task-form");
    const taskInput = document.querySelector("#task-input");
    const taskList = document.querySelector("#task-list");
    const taskCount = document.querySelector("#task-count");
    const clearCompleted = document.querySelector("#clear-completed");

    if (taskForm && taskInput && taskList) {

        let tasks = [];

        // Load previously saved tasks.
        try {
            tasks = JSON.parse(
                localStorage.getItem("handbook-tasks") || "[]"
            );

            if (!Array.isArray(tasks)) {
                tasks = [];
            }
        } catch (error) {
            tasks = [];
        }

        // Save tasks in the browser.
        function saveTasks() {
            try {
                localStorage.setItem(
                    "handbook-tasks",
                    JSON.stringify(tasks)
                );
            } catch (error) {
                // The checklist can still work during this visit.
            }
        }

        // Display the tasks on the page.
        function displayTasks() {

            taskList.innerHTML = "";

            if (tasks.length === 0) {
                const emptyMessage = document.createElement("li");

                emptyMessage.className = "empty-message";
                emptyMessage.textContent =
                    "Your checklist is empty. Add a task to begin!";

                taskList.appendChild(emptyMessage);
            }

            tasks.forEach(function (task) {

                const listItem = document.createElement("li");

                if (task.completed) {
                    listItem.classList.add("completed");
                }

                // Checkbox for completing a task.
                const checkbox = document.createElement("input");

                checkbox.type = "checkbox";
                checkbox.checked = task.completed;
                checkbox.setAttribute(
                    "aria-label",
                    "Mark " + task.text + " as completed"
                );

                checkbox.addEventListener("change", function () {

                    task.completed = checkbox.checked;

                    saveTasks();
                    displayTasks();
                });

                // Task description.
                const taskText = document.createElement("span");

                taskText.className = "task-text";
                taskText.textContent = task.text;

                // Delete button.
                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.className = "delete-task";
                deleteButton.textContent = "×";
                deleteButton.setAttribute(
                    "aria-label",
                    "Delete task: " + task.text
                );

                deleteButton.addEventListener("click", function () {

                    tasks = tasks.filter(function (item) {
                        return item.id !== task.id;
                    });

                    saveTasks();
                    displayTasks();
                });

                listItem.append(checkbox, taskText, deleteButton);

                taskList.appendChild(listItem);
            });

            // Update remaining task count.
            const remaining = tasks.filter(function (task) {
                return !task.completed;
            }).length;

            taskCount.textContent =
                remaining + (remaining === 1
                    ? " task remaining"
                    : " tasks remaining");
        }

        // Add a new task.
        taskForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const taskText = taskInput.value.trim();

            if (taskText === "") {
                taskInput.focus();
                return;
            }

            tasks.push({
                id: Date.now() + Math.random(),
                text: taskText,
                completed: false
            });

            saveTasks();
            displayTasks();

            taskInput.value = "";
            taskInput.focus();
        });

        // Remove all completed tasks.
        if (clearCompleted) {

            clearCompleted.addEventListener("click", function () {

                tasks = tasks.filter(function (task) {
                    return !task.completed;
                });

                saveTasks();
                displayTasks();
            });
        }

        displayTasks();
    }


    // -------------------------------------
    // 5. GPA CALCULATOR
    // -------------------------------------

    const gpaForm = document.querySelector("#gpa-form");
    const courseRows = document.querySelector("#course-rows");
    const addCourseButton = document.querySelector("#add-course");
    const gpaResult = document.querySelector("#gpa-result");

    if (gpaForm && courseRows && addCourseButton && gpaResult) {

        let courseNumber = courseRows.querySelectorAll(".course-row").length;

        // Enable or disable remove buttons.
        function updateRemoveButtons() {

            const rows = courseRows.querySelectorAll(".course-row");

            rows.forEach(function (row) {

                const removeButton = row.querySelector(".remove-course");

                removeButton.disabled = rows.length <= 1;
            });
        }

        // Add another course row.
        function addCourse() {

            courseNumber++;

            const row = document.createElement("div");

            row.className = "course-row";

            const creditsId = "credits-" + courseNumber;
            const gradeId = "grade-" + courseNumber;

            row.innerHTML = `
                <div>
                    <label for="${creditsId}">Credits</label>
                    <input id="${creditsId}" class="credits"
                        type="number" min="0.5" max="12"
                        step="0.5" value="3" required>
                </div>

                <div>
                    <label for="${gradeId}">Grade</label>
                    <select id="${gradeId}" class="grade">
                        <option value="4">A (4.0)</option>
                        <option value="3">B (3.0)</option>
                        <option value="2">C (2.0)</option>
                        <option value="1">D (1.0)</option>
                        <option value="0">F (0.0)</option>
                    </select>
                </div>

                <button class="remove-course" type="button"
                    aria-label="Remove course ${courseNumber}">×</button>
            `;

            courseRows.appendChild(row);

            row.querySelector(".remove-course").addEventListener(
                "click",
                function () {
                    row.remove();
                    updateRemoveButtons();
                }
            );

            updateRemoveButtons();
        }

        addCourseButton.addEventListener("click", addCourse);

        // Remove the original course rows.
        courseRows.querySelectorAll(".remove-course").forEach(
            function (button) {

                button.addEventListener("click", function () {

                    button.closest(".course-row").remove();

                    updateRemoveButtons();
                });
            }
        );

        // Calculate weighted GPA.
        gpaForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const rows = courseRows.querySelectorAll(".course-row");

            let totalCredits = 0;
            let totalPoints = 0;

            for (const row of rows) {

                const creditsInput = row.querySelector(".credits");
                const gradeInput = row.querySelector(".grade");

                const credits = Number(creditsInput.value);
                const grade = Number(gradeInput.value);

                if (!creditsInput.checkValidity() ||
                    !Number.isFinite(credits) ||
                    credits <= 0) {

                    creditsInput.reportValidity();
                    creditsInput.focus();

                    return;
                }

                totalCredits += credits;
                totalPoints += credits * grade;
            }

            if (totalCredits === 0) {
                return;
            }

            const gpa = totalPoints / totalCredits;

            gpaResult.innerHTML = `
                <p>Estimated GPA</p>
                <strong>${gpa.toFixed(2)}</strong>
                <span>${totalCredits} total credit hours</span>
            `;
        });

        updateRemoveButtons();
    }


    // -------------------------------------
    // 6. COLLEGE LIFE GOAL SELECTOR
    // -------------------------------------

    const goalButtons = document.querySelectorAll(".goal-button");
    const goalMessage = document.querySelector("#goal-message");

    goalButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove selection from other buttons.
            goalButtons.forEach(function (otherButton) {
                otherButton.classList.remove("selected");
            });

            // Highlight the selected goal.
            button.classList.add("selected");

            const selectedGoal = button.dataset.goal;

            goalMessage.textContent =
                "Your focus this week: " + selectedGoal +
                ". Choose one small action you can take to get started.";
        });
    });

});
