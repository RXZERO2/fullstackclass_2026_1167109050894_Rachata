// ===== Contact form validation =====
const form = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

const fields = {
  name: { label: "ชื่อ-นามสกุล" },
  email: { label: "อีเมล" },
  subject: { label: "หัวข้อเรื่อง" },
  message: { label: "ข้อความ" },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.add("has-error");
  field.querySelector(".error-msg").textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const field = input.closest(".field");
  field.classList.remove("has-error");
  field.querySelector(".error-msg").textContent = "";
  input.removeAttribute("aria-invalid");
}

// Returns an error message, or "" when the field is valid
function validateField(input) {
  const value = input.value.trim(); // ตัดช่องว่างหัว-ท้าย กันกรอกแต่ space
  const { label } = fields[input.name];

  if (value === "") return `กรุณากรอก${label}`;
  if (input.name === "email" && !EMAIL_PATTERN.test(value)) {
    return "รูปแบบอีเมลไม่ถูกต้อง";
  }
  return "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalid = null;
  let hasEmpty = false;

  Object.keys(fields).forEach((key) => {
    const input = form.elements[key];
    const error = validateField(input);

    if (error) {
      setError(input, error);
      if (input.value.trim() === "") hasEmpty = true;
      if (!firstInvalid) firstInvalid = input;
    } else {
      clearError(input);
    }
  });

  if (firstInvalid) {
    formAlert.textContent = hasEmpty
      ? "กรุณากรอกข้อมูลให้ครบถ้วน"
      : "กรุณาตรวจสอบข้อมูลให้ถูกต้อง";
    formAlert.hidden = false;
    firstInvalid.focus();
    return;
  }

  formAlert.hidden = true;
  alert("ส่งข้อความเสร็จสิ้น");
  form.reset();
});

// ล้างข้อความแจ้งเตือนทันทีเมื่อผู้ใช้แก้ไขช่องที่ผิด
Object.keys(fields).forEach((key) => {
  const input = form.elements[key];
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("has-error") && !validateField(input)) {
      clearError(input);
    }
    if (!form.querySelector(".field.has-error")) formAlert.hidden = true;
  });
});

// ===== Animate skill bars when they scroll into view =====
const bars = document.querySelector(".bars");
if (bars && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          bars.classList.add("is-visible");
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(bars);
} else if (bars) {
  bars.classList.add("is-visible");
}
