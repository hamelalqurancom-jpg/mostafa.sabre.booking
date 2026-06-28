/* ================================================
   RADAR BOOKING — APP.JS
   ================================================ */

const WHATSAPP_NUMBER = '201202677912'; // +20 12 02677912

/* ---- Helpers ---- */
function $(id) { return document.getElementById(id); }

function showToast(msg, duration = 3000) {
  const toast = $('toast');
  $('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function setError(fieldId, show) {
  const input = $(fieldId);
  const err   = $('err-' + fieldId);
  if (show) {
    input.classList.add('is-error');
    err.classList.add('visible');
  } else {
    input.classList.remove('is-error');
    err.classList.remove('visible');
  }
}

function isValidPhone(val) {
  return /^01[0125]\d{8}$/.test(val.trim());
}

/* Clear errors on input */
['studentName','studentPhone','parentPhone','address','grade'].forEach(id => {
  const el = $(id);
  if (!el) return;
  el.addEventListener('input', () => setError(id, false));
  el.addEventListener('change', () => setError(id, false));
});

/* ---- Main submit ---- */
function submitBooking() {
  const name        = $('studentName').value.trim();
  const studentTel  = $('studentPhone').value.trim();
  const parentTel   = $('parentPhone').value.trim();
  const address     = $('address').value.trim();
  const grade       = $('grade').value;

  let valid = true;

  if (!name) { setError('studentName', true); valid = false; }
  if (!isValidPhone(studentTel)) { setError('studentPhone', true); valid = false; }
  if (!isValidPhone(parentTel))  { setError('parentPhone',  true); valid = false; }
  if (!address) { setError('address', true); valid = false; }
  if (!grade)   { setError('grade',   true); valid = false; }

  if (!valid) {
    // Scroll to first error
    const firstErr = document.querySelector('.field__input.is-error');
    if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  /* Build WhatsApp message */
  const msg =
    `📚 *طلب حجز جديد — ردار العلوم والكيمياء*\n\n` +
    `👤 *اسم الطالب:* ${name}\n` +
    `📱 *هاتف الطالب:* ${studentTel}\n` +
    `📞 *هاتف ولي الأمر:* ${parentTel}\n` +
    `📍 *العنوان:* ${address}\n` +
    `🎓 *الصف الدراسي:* ${grade}\n\n` +
    `⏰ وقت الطلب: ${new Date().toLocaleString('ar-EG')}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* Button loading state */
  const btn = $('bookBtn');
  btn.classList.add('loading');
  btn.querySelector('.btn-book__text').textContent = 'جاري الفتح';

  showToast('✅ جاري فتح واتساب...', 2500);

  setTimeout(() => {
    window.open(url, '_blank');
    btn.classList.remove('loading');
    btn.querySelector('.btn-book__text').textContent = 'احجز الآن عبر واتساب';
  }, 600);
}
