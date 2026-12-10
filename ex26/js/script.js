const form = document.getElementById('clubForm');
const successAlert = document.getElementById('successAlert');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    successAlert.classList.add('d-none');
    form.reportValidity();
    return;
  }

  const name = document.getElementById('fullName').value.trim();
  const className = document.getElementById('className').value;
  const skill = document.querySelector('input[name="skill"]:checked').nextElementSibling.textContent;

  successAlert.textContent = `Đăng ký thành công! Chào ${name} (${className}), kỹ năng "${skill}". CLB sẽ liên hệ với bạn qua email.`;
  successAlert.classList.remove('d-none');
  successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

form.addEventListener('reset', () => {
  successAlert.classList.add('d-none');
  form.classList.remove('was-validated');
});
