document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successMessage = document.getElementById("successMessage");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const errorDivs = form.querySelectorAll(".error");
    errorDivs.forEach(div => div.textContent = "");
    [nameInput, emailInput, messageInput].forEach(input => input.classList.remove("error"));
    successMessage.textContent = "";

    if (nameInput.value.trim() === "") {
      nameInput.classList.add("error");
      nameInput.nextElementSibling.textContent = "Nama wajib diisi!";
      hasError = true;
    }


    if (emailInput.value.trim() === "") {
      emailInput.classList.add("error");
      emailInput.nextElementSibling.textContent = "Email wajib diisi!";
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
      emailInput.classList.add("error");
      emailInput.nextElementSibling.textContent = "Format email tidak valid!";
      hasError = true;
    }

    if (messageInput.value.trim() === "") {
      messageInput.classList.add("error");
      messageInput.nextElementSibling.textContent = "Pesan wajib diisi!";
      hasError = true;
    }

    // Jika semua valid
    if (!hasError) {
      successMessage.textContent = "Pesan berhasil dikirim!";
      form.reset();
    }
  });
});
