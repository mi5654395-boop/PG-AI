<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PG AI - Your Smart AI Assistant</title>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: #090910;
  color: white;
  font-family: Arial, sans-serif;
}

.app {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 230px;
  min-width: 230px;
  background: #15131f;
  padding: 22px 14px;
  border-right: 1px solid #30213f;
}

.logo {
  font-size: 27px;
  font-weight: bold;
  color: #c78aff;
  margin-bottom: 30px;
  text-align: center;
}

.side-button {
  display: block;
  width: 100%;
  padding: 13px;
  margin-bottom: 12px;
  border: 1px solid #38264d;
  border-radius: 9px;
  background: #211a2c;
  color: white;
  text-align: left;
  font-size: 14px;
  cursor: pointer;
}

.side-button:hover {
  background: #43275c;
}

.delete-button {
  background: #45202b;
  border-color: #783347;
}

.created {
  margin-top: 35px;
  color: #aaa;
  font-size: 12px;
  text-align: center;
}

.main {
  flex: 1;
  min-width: 0;
  padding: 25px 18px;
  display: flex;
  flex-direction: column;
}

.header {
  text-align: center;
  margin-bottom: 25px;
}

.header h1 {
  color: #c78aff;
  font-size: 32px;
}

.header p {
  color: #aaa;
  margin-top: 7px;
}

.chat {
  flex: 1;
  width: 100%;
  max-width: 850px;
  margin: auto;
  padding-bottom: 20px;
}

.message {
  padding: 14px;
  border-radius: 12px;
  margin: 12px 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.user {
  background: #302044;
}

.assistant {
  background: #1b1b27;
  border: 1px solid #30263c;
}

.assistant h1,
.assistant h2,
.assistant h3 {
  color: #d3a3ff;
  text-align: left;
  margin: 12px 0;
}

.assistant h1 { font-size: 24px; }
.assistant h2 { font-size: 21px; }
.assistant h3 { font-size: 18px; }

.assistant p {
  margin: 10px 0;
}

.assistant ul,
.assistant ol {
  padding-left: 24px;
}

.assistant code {
  background: #333040;
  padding: 3px 5px;
  border-radius: 4px;
}

.assistant pre {
  background: #101018;
  padding: 12px;
  overflow-x: auto;
  border-radius: 8px;
}

.assistant blockquote {
  border-left: 3px solid #bd82ff;
  padding-left: 12px;
  color: #ccc;
}

.assistant hr {
  border: 0;
  border-top: 1px solid #555;
  margin: 12px 0;
}

.input-area {
  display: flex;
  gap: 8px;
  width: 100%;
  max-width: 850px;
  margin: auto;
  padding: 10px 0;
  background: #090910;
}

input {
  flex: 1;
  min-width: 0;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #49335e;
  background: #1b1925;
  color: white;
  font-size: 16px;
  outline: none;
}

.send {
  padding: 0 20px;
  background: #8b35c8;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.5;
  cursor: wait;
}

@media(max-width: 600px) {
  .sidebar {
    width: 145px;
    min-width: 145px;
    padding: 15px 8px;
  }

  .logo {
    font-size: 21px;
  }

  .side-button {
    font-size: 12px;
    padding: 11px 7px;
  }

  .main {
    padding: 20px 10px;
  }

  .header h1 {
    font-size: 25px;
  }

  .input-area {
    gap: 5px;
  }

  .send {
    padding: 0 12px;
  }
}
</style>
</head>

<body>

<div class="app">

  <aside class="sidebar">

    <div class="logo">👑 PG AI</div>

    <button class="side-button" onclick="newChat()">
      ✚ New Chat
    </button>

    <button class="side-button delete-button"
      onclick="deleteHistory()">
      🗑️ Delete History
    </button>

    <button class="side-button" onclick="showHistory()">
      🕘 Chat History
    </button>

    <button class="side-button" onclick="uploadImage()">
      🖼️ Image Upload
    </button>

    <button class="side-button" onclick="showSettings()">
      ⚙️ Settings
    </button>

    <button class="side-button" onclick="showAbout()">
      ℹ️ About PG AI
    </button>

    <div class="created">
      Created by<br>
      Mohammad Faheem
    </div>

  </aside>

  <main class="main">

    <header class="header">
      <h1>Welcome to PG AI</h1>
      <p>Your Smart AI Assistant</p>
    </header>

    <section class="chat" id="chat">
      <div class="message assistant">
        Welcome to PG AI! Ask me anything.
      </div>
    </section>

    <div class="input-area">
      <input
        id="message"
        type="text"
        placeholder="Ask anything..."
      >
      <button class="send" id="send"
        onclick="sendMessage()">
        Send
      </button>
    </div>

  </main>
</div>

<input type="file" id="imageInput"
  accept="image/*" hidden>

<script>

const chat = document.getElementById("chat");

const welcomeMessage =
  "Welcome to PG AI! Ask me anything.";

function newChat() {
  chat.innerHTML = `
    <div class="message assistant">
      ${welcomeMessage}
    </div>
  `;
}

function deleteHistory() {
  if (confirm("Delete this chat history?")) {
    newChat();
  }
}

function showHistory() {
  alert("Chat history is not saved yet.");
}

function uploadImage() {
  document.getElementById("imageInput").click();
}

function showSettings() {
  alert("PG AI Settings coming soon!");
}

function showAbout() {
  alert(
    "PG AI\nYour Smart AI Assistant\nCreated by Mohammad Faheem"
  );
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function formatMarkdown(text) {
  const lines = escapeHTML(text).replace(/\r/g, "").split("\n");
  let html = "";
  let paragraph = [];
  let list = "";

  function closeParagraph() {
    if (paragraph.length) {
      html += "<p>" + paragraph.join(" ") + "</p>";
      paragraph = [];
    }
  }

  function closeList() {
    if (list) {
      html += "</" + list + ">";
      list = "";
    }
  }

  function inline(text) {
    return text
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+)/);
    const bullet = line.match(/^\s*[-*]\s+(.+)/);
    const number = line.match(/^\s*\d+\.\s+(.+)/);
    const quote = line.match(/^&gt;\s?(.*)/);

    if (!line.trim()) {
      closeParagraph();
      closeList();
    } else if (heading) {
      closeParagraph();
      closeList();
      const level = heading[1].length;
      html += `<h${level}>${inline(heading[2])}</h${level}>`;
    } else if (/^---+$/.test(line.trim())) {
      closeParagraph();
      closeList();
      html += "<hr>";
    } else if (bullet || number) {
      closeParagraph();
      const type = bullet ? "ul" : "ol";
      if (list !== type) {
        closeList();
        list = type;
        html += `<${list}>`;
      }
      html += `<li>${inline(bullet ? bullet[1] : number[1])}</li>`;
    } else if (quote) {
      closeParagraph();
      closeList();
      html += `<blockquote>${inline(quote[1])}</blockquote>`;
    } else {
      closeList();
      paragraph.push(inline(line));
    }
  }

  closeParagraph();
  closeList();
  return html;
}

async function sendMessage() {
  const input = document.getElementById("message");
  const button = document.getElementById("send");
  const message = input.value.trim();

  if (!message || button.disabled) return;

  const userDiv = document.createElement("div");
  userDiv.className = "message user";
  userDiv.textContent = "You: " + message;
  chat.appendChild(userDiv);

  const answerDiv = document.createElement("div");
  answerDiv.className = "message assistant";
  answerDiv.textContent = "PG AI is thinking...";
  chat.appendChild(answerDiv);

  input.value = "";
  button.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    answerDiv.innerHTML = formatMarkdown(
      data.answer || "No answer received."
    );

  } catch (error) {
    answerDiv.textContent = "Error: " + error.message;
  } finally {
    button.disabled = false;
    input.focus();
  }
}

document.getElementById("message").addEventListener(
  "keydown", event => {
    if (event.key === "Enter") {
      sendMessage();
    }
  }
);

</script>
</body>
</html>

HTML
