
const seatMonths = ['январе','феврале','марте','апреле','мае','июне','июле','августе','сентябре','октябре','ноябре','декабре'];
const schoolMonth = new Intl.DateTimeFormat('en-US', {month:'numeric', timeZone:'Asia/Yekaterinburg'});
function refreshSeatNotes() {
  const month = seatMonths[Number(schoolMonth.format(new Date())) - 1];
  for (const note of document.querySelectorAll('.seat-note')) {
    note.textContent = 'Осталось 5 мест в ' + month;
    note.hidden = false;
  }
}
refreshSeatNotes();
document.addEventListener('visibilitychange', refreshSeatNotes);
setInterval(refreshSeatNotes, 60000);

const application = document.getElementById('course-application');
const region = application.elements.region;
const phone = application.elements.phone;
const prefix = document.getElementById('phone-prefix');
function checkPhone() {
  const digits = phone.value.replace(/\D/g, '');
  const validLength = ['ru', 'kz'].includes(region.value)
    ? digits.length === 10
    : digits.length >= 4 && digits.length + prefix.textContent.length - 1 <= 15;
  const valid = /^[0-9 ()-]+$/.test(phone.value) && validLength;
  phone.setCustomValidity(!phone.value || valid ? '' : 'Введите номер без кода страны и проверьте количество цифр.');
}
function updateRegion() {
  document.getElementById("country-symbol").textContent = region.value.toUpperCase();
  prefix.textContent = region.selectedOptions[0].dataset.prefix;
  phone.placeholder = ['ru','kz'].includes(region.value) ? '(999) 999-99-99' : 'Номер без кода страны';
  checkPhone();
}
region.addEventListener('change', updateRegion);
phone.addEventListener('input', checkPhone);
updateRegion();
application.addEventListener('submit', event => {
  event.preventDefault();
  checkPhone();
  if (!application.reportValidity()) return;
  application.querySelector('[role=status]').textContent = 'Демонстрация завершена. Данные не отправлялись.';
});

const signup = document.querySelector('dialog');
document.querySelectorAll('[data-signup]').forEach(button => {
  button.addEventListener('click', () => signup.showModal());
});
signup.querySelector('.close').addEventListener('click', () => signup.close());
