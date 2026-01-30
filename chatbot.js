// --- LOGIC: RULE-BASED RESPONSES ---
function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("reset") || input.includes("password")) {
        return "To reset your password, please visit the IT Portal settings page.";
    } else if (input.includes("status") || input.includes("down")) {
        return "All systems are currently operational. Server load is normal.";
    } else if (input.includes("hello") || input.includes("hi")) {
        return "Greetings! I am ready to assist.";
    } else if (input.includes("support") || input.includes("help")) {
        return "You can reach the support desk at ext. 5500.";
    } else {
        // Error Handling / Default Response
        return "I'm sorry, I didn't understand that command. Try using the quick reply buttons.";
    }
}

// --- CORE FUNCTIONS ---
function sendMessage() {
    const inputField = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const text = inputField.value.trim();

    if (text === "") return;

    // 1. Display User Message
    addMessage(text, "user-message");
    inputField.value = ""; // Clear input

    // 2. Simulate "Thinking" Delay (1 Second)
    setTimeout(() => {
        const botResponse = getBotResponse(text);
        addMessage(botResponse, "bot-message");
    }, 1000); // 1000ms = 1 second delay
}

function quickReply(text) {
    const inputField = document.getElementById("user-input");
    inputField.value = text;
    sendMessage();
}

function addMessage(text, className) {
    const chatBox = document.getElementById("chat-box");
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", className);
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);

    // Auto-scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Allow pressing "Enter" to send
function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}