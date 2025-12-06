// Black Ranger Identity Vault - JavaScript
// Form handling and future QR code generation

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("identityForm");
  const qrBox = document.querySelector(".qr-placeholder");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const rangerId = document.getElementById("rangerId").value;
    const role = document.getElementById("role").value;

    console.log("Identity Generated:", {
      name,
      email,
      rangerId,
      role,
      timestamp: new Date().toISOString(),
    });

    // ✅ Demo QR UI update (backend baad mein)
    qrBox.innerHTML = `
      <div class="qr-placeholder-box">
        <span>QR DEMO</span>
      </div>
      <p><strong>${name}</strong> (${role})</p>
      <p>ID: ${rangerId}</p>
      <p>Real QR will be shown after backend integration.</p>
    `;
  });
});
