function handleSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('contact-form');
    const success = document.getElementById('form-success');
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      form.querySelectorAll('.form-input, .form-checkbox').forEach(el => el.style.opacity = '0.4');
      btn.style.display = 'none';
      success.classList.add('show');
    }, 800);
  }