function generatePassword() {
  const baseInput = document.getElementById("base");
  const base = baseInput.value || "Linkaja";

  const symbols = ["@", "#"];
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let rand = "";
  for (let i = 0; i < 10; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  const sym1 = symbols[Math.floor(Math.random() * symbols.length)];
  const sym2 = symbols[Math.floor(Math.random() * symbols.length)];

  document.getElementById("password").value =
    base + sym1 + rand + sym2;
}

function copyPassword() {
  const input = document.getElementById("password");
  if (!input.value) return;

  navigator.clipboard.writeText(input.value);

  const btn = document.getElementById("copyBtn");
  btn.innerText = "Copied ✔";
  btn.classList.add("success");
}

