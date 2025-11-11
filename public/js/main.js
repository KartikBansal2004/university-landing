// ----------------- CONFIG -----------------
const PIPEDREAM_URL = "https://eodqksrylkok22y.m.pipedream.net"; // replace with your actual Pipedream webhook

// ----------------- LEAD FORM HANDLER -----------------
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll(".lead-form");

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msgBox = form.querySelector(".form-msg");

      const formData = Object.fromEntries(new FormData(form).entries());

      msgBox.textContent = "Submitting...";
      msgBox.style.color = "#555";

      try {
        const res = await fetch(PIPEDREAM_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (res.ok) {
          msgBox.textContent = "✅ Thank you! We’ll contact you soon.";
          msgBox.style.color = "green";
          form.reset();
        } else {
          throw new Error("Network error");
        }
      } catch (err) {
        msgBox.textContent = "❌ Something went wrong. Try again later.";
        msgBox.style.color = "red";
      }
    });
  });

  // ----------------- FEE MODAL HANDLER -----------------
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-card">
      <button class="close">&times;</button>
      <div class="modal-body"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const closeBtn = modal.querySelector(".close");
  const modalBody = modal.querySelector(".modal-body");

  // Fee data for both universities
  const feeData = {
    uni1: {
      name: "Astor Private University",
      courses: [
        { name: "B.Tech Computer Science", duration: "4 Years", fees: "₹1,25,000 / Year" },
        { name: "BBA", duration: "3 Years", fees: "₹95,000 / Year" },
        { name: "M.Sc Data Science", duration: "2 Years", fees: "₹1,40,000 / Year" },
      ],
    },
    uni2: {
      name: "Benton Institute of Technology",
      courses: [
        { name: "B.Tech Electronics", duration: "4 Years", fees: "₹1,10,000 / Year" },
        { name: "B.Des", duration: "4 Years", fees: "₹1,30,000 / Year" },
        { name: "MBA", duration: "2 Years", fees: "₹1,75,000 / Year" },
      ],
    },
  };

  // When user clicks button
  document.querySelectorAll("[data-fees]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const uni = btn.getAttribute("data-fees");
      const data = feeData[uni];

      if (data) {
        modalBody.innerHTML = `
          <h3>${data.name} - Fee Structure</h3>
          <table style="width:100%; margin-top:10px; border-collapse:collapse;">
            <thead>
              <tr style="background:#004aad; color:white;">
                <th style="padding:8px;">Course</th>
                <th style="padding:8px;">Duration</th>
                <th style="padding:8px;">Fees</th>
              </tr>
            </thead>
            <tbody>
              ${data.courses
                .map(
                  (c) => `
              <tr style="background:#f8f9fa; border-bottom:1px solid #ddd;">
                <td style="padding:8px;">${c.name}</td>
                <td style="padding:8px;">${c.duration}</td>
                <td style="padding:8px;">${c.fees}</td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        `;
        modal.classList.add("open");
      }
    });
  });

  // Close modal
  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
});
