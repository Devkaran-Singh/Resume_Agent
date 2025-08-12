document.addEventListener("DOMContentLoaded", () => {
  function scrollToBottom() {
    const main = document.querySelector("main");
    main.scrollTop = main.scrollHeight;
  }
  const input = document.querySelector("input");
  const button = document.querySelector("button");
  const main = document.querySelector("main");

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      button.click();
    }
  });
  button.addEventListener("click", async () => {
    const message = input.value;
    if (!message) {
      return;
    }
    input.value = "";
    const messageElement = document.createElement("div");
    messageElement.classList.add("question");
    messageElement.textContent = message;
    main.appendChild(messageElement);
    scrollToBottom();
    const msg = document.createElement("div");
    msg.classList.add("think");
    msg.textContent = "Analysing...";
    main.appendChild(msg);
    scrollToBottom();

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      const reply = data.html;

      const responseElement = document.createElement("div");
      msg.remove();
      responseElement.classList.add("answer");
      responseElement.innerHTML = reply;
      main.appendChild(responseElement);
      scrollToBottom();
    } catch (error) {
      console.error("Error:", error);
    }
  });
});
