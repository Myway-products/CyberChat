const loginScreen = document.getElementById("loginScreen");
const chatScreen = document.getElementById("chatScreen");
const loginBtn = document.getElementById("loginBtn");
const passwordInput = document.getElementById("passwordInput");
const loginError = document.getElementById("loginError");
const chatForm = document.getElementById("chatForm");
const msgInput = document.getElementById("msgInput");
const messages = document.getElementById("messages");
const fileInput = document.getElementById("fileInput");

// التحقق من كلمة المرور
loginBtn.addEventListener("click", () => {
    if(passwordInput.value.trim() === "cybersecurity"){
        loginScreen.classList.add("hidden");
        chatScreen.classList.remove("hidden");
    } else {
        loginError.textContent = "كلمة المرور خطأ! حاول مرة أخرى.";
    }
});

// الاتصال بالسيرفر
const socket = io();

// إرسال الرسائل
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if(msgInput.value){
        socket.emit("chat message", msgInput.value);
        msgInput.value = "";
    }

    if(fileInput.files.length > 0){
        const file = fileInput.files[0];
        const reader = new FileReader();
        reader.onload = function(evt){
            socket.emit("chat file", {name: file.name, data: evt.target.result});
        }
        reader.readAsDataURL(file);
        fileInput.value = "";
    }
});

// استقبال الرسائل
socket.on("chat message", (msg) => {
    const p = document.createElement("p");
    p.textContent = msg;
    messages.appendChild(p);
    messages.scrollTop = messages.scrollHeight;
});

// استقبال الملفات
socket.on("chat file", (fileData) => {
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = fileData.data;
    a.textContent = `📁 ${fileData.name}`;
    a.download = fileData.name;
    p.appendChild(a);
    messages.appendChild(p);
    messages.scrollTop = messages.scrollHeight;
});
