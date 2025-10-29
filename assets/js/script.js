// === Hiệu ứng gõ chữ ===
const typewriterText = [
  "Frontend Developer",
  "Web Designer",
  "UI/UX Enthusiast",
];
let index = 0,
  charIndex = 0;
const typeElement = document.getElementById("typewriter");

function typeEffect() {
  if (charIndex < typewriterText[index].length) {
    typeElement.textContent += typewriterText[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typeElement.textContent = typewriterText[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 60);
  } else {
    index = (index + 1) % typewriterText.length;
    setTimeout(typeEffect, 500);
  }
}

typeEffect();

// === Xử lý form liên hệ với SweetAlert2 ===
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    Swal.fire({
      title: "⚠️ Thiếu thông tin!",
      text: "Vui lòng điền đầy đủ họ tên, email và nội dung.",
      icon: "warning",
      confirmButtonText: "OK",
      confirmButtonColor: "#d33",
    });
    return;
  }

  // Hiệu ứng loading khi gửi
  Swal.fire({
    title: "Đang gửi...",
    text: "Vui lòng chờ trong giây lát...",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  // Giả lập thời gian gửi (2 giây)
  setTimeout(() => {
    Swal.fire({
      title: "🎉 Gửi thành công!",
      text: `Cảm ơn bạn ${name}! Mình sẽ phản hồi sớm nhất có thể.`,
      icon: "success",
      confirmButtonText: "OK",
      confirmButtonColor: "#3085d6",
    });

    e.target.reset();
  }, 2000);
});

// === Hiệu ứng chạy thanh kỹ năng khi cuộn đến ===
document.addEventListener("DOMContentLoaded", () => {
  const skillSection = document.getElementById("skills");
  const progressBars = document.querySelectorAll(".progress-bar");

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        progressBars.forEach((bar) => {
          const finalWidth = bar.getAttribute("style").match(/(\d+)%/)[1];
          bar.style.width = "0";
          setTimeout(() => {
            bar.style.transition = "width 1.5s ease-in-out";
            bar.style.width = finalWidth + "%";
          }, 200);
        });
      }
    },
    { threshold: 0.4 }
  );

  observer.observe(skillSection);
});
