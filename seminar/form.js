(() => {
  const form = document.querySelector('#seminar-form');
  const fields = document.querySelector('#fields');
  const status = document.querySelector('#form-status');
  const config = window.SEMINAR_CONFIG || {};
  let endpoint;
  try { endpoint = new URL(config.endpoint); } catch { return; }
  if (!config.enabled || endpoint.origin !== 'https://formsubmit.co' || endpoint.pathname === '/' || endpoint.search || endpoint.hash) return;
  const options = [...form.elements['참석일정'].options].filter(option => option.value);
  const now = Date.now();
  options.forEach(option => { if (Date.parse(option.value) <= now) { option.disabled = true; option.textContent += ' (마감)'; } });
  if (options.every(option => option.disabled)) { status.textContent = '이번 설명회 신청이 마감되었습니다. 다음 일정은 학원으로 문의해 주세요.'; return; }
  form.action = endpoint.href;
  fields.disabled = false;
  status.textContent = '참석할 날짜와 연락처를 확인한 후 신청해 주세요.';
  form.addEventListener('submit', event => {
    for (const field of form.querySelectorAll('input[required], textarea')) {
      if (field.type !== 'checkbox') field.value = field.value.trim();
    }
    const date = Date.parse(form.elements['참석일정'].value);
    if (!form.reportValidity() || !Number.isFinite(date) || date <= Date.now()) {
      event.preventDefault(); status.textContent = '필수 정보와 신청 가능한 일정을 확인해 주세요.'; return;
    }
    status.textContent = '보안 확인 화면으로 이동합니다. 전송이 완료되지 않으면 전화로 문의해 주세요.';
  });
})();
