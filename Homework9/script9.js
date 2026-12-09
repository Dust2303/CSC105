// List of soccer players
const players = [
    "Dustin Harrier - Goalkeeper - Sophomore",
    "Eric Fowler - Forward - Senior",
    "Devan Donskoy - Midfielder - Sophomore",
    "Sam Little - Defender - Junior",
    "Connor Smith - Defender - Senior",
    "Quentin Cook - Midfielder - Junior",
    "Abdul Shuaib - Midfielder - Sophomore",
    "Bobby Bootay - Defender - Senior",
    "Austin Fabry - Goalkeeper - Freshman",
    "John Rummel - Goalkeeper - Senior",
    "Nat Rosario - Defender - Junior",
    "Logan Punkao - Defender - Sophomore",
    "Lucas Cuneo - Midfielder - Sophomore",
    "David Duarte - Midfielder - Senior",
    "Sangay Gurung - Midfielder - Senior",
    "Thomas Schultz - Foward - Freshman",
    "Andrew Shershtnyov - Defender - Sophomore",
     "Andrew Beurmann - Goalkeeper - Freshman",
      "Aiden Abbott - Goalkeeper - Freshman",
];

// Display all players when the page loads
const playerList = document.getElementById("playerList");

function displayPlayers() {
    players.forEach(function(player) {
        const li = document.createElement("li");
        li.textContent = player;
        playerList.appendChild(li);
    });
}

// Search through the players
function searchPlayers() {
    const searchText = document.getElementById("searchInput").value;

    const items = playerList.children;

    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase().includes(searchText.toLowerCase())) {
            items[i].classList.remove("hidden");
        } else {
            items[i].classList.add("hidden");
        }
    }
}

// Load players when the page opens
displayPlayers();


// ===== Recruit Me Form Validation =====

const recruitForm = document.getElementById("recruitForm");

if (recruitForm) {

    const name = document.getElementById("recruitName");
    const email = document.getElementById("recruitEmail");
    const message = document.getElementById("recruitMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");
    const charCount = document.getElementById("charCount");

    // Validate the name
    function validateName() {

        const nameValue = name.value.trim();

        if (nameValue === "") {
            nameError.textContent = "Name cannot be blank.";
            return false;
        }

        if (!nameValue.includes(" ")) {
            nameError.textContent = "Please include first and last name.";
            return false;
        }

        nameError.textContent = "";
        return true;
    }

    // Validate the email
    function validateEmail() {

        const emailValue = email.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === "") {
            emailError.textContent = "Email cannot be blank.";
            return false;
        }

        if (!emailPattern.test(emailValue)) {
            emailError.textContent = "Please enter a valid email address.";
            return false;
        }

        emailError.textContent = "";
        return true;
    }

    // Validate the message
    function validateMessage() {

        const messageValue = message.value.trim();

        if (messageValue === "") {
            messageError.textContent = "Message cannot be blank.";
            return false;
        }

        if (message.value.length > 300) {
            messageError.textContent = "Message cannot exceed 300 characters.";
            return false;
        }

        messageError.textContent = "";
        return true;
    }

    // Update character counter
    message.addEventListener("input", function() {
        charCount.textContent = message.value.length;
    });

    // Remove errors as users correct their information
    name.addEventListener("input", validateName);
    email.addEventListener("input", validateEmail);
    message.addEventListener("input", validateMessage);

    // Check everything when the form is submitted
    recruitForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const validName = validateName();
        const validEmail = validateEmail();
        const validMessage = validateMessage();

        if (validName && validEmail && validMessage) {

            successMessage.textContent =
                "Thank you for your interest in becoming a Celtic!";

            recruitForm.reset();
            charCount.textContent = "0";

            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";

        } else {

            successMessage.textContent = "";

        }

    });

}
