// document.getElementById("card-name").addEventListener("input", function () {
//     document.getElementById("display-name").textContent = this.value || "JANE APPLESEED";
// });

// document.getElementById("card-number").addEventListener("input", function () {
//     let value = this.value.replace(/\D/g, "");
//     value = value.replace(/(.{4})/g, "$1 ").trim();
//     this.value = value;
//     document.getElementById("display-number").textContent = value || "0000 0000 0000 0000";
// });

// document.getElementById("exp-month").addEventListener("input", updateExp);
// document.getElementById("exp-year").addEventListener("input", updateExp);

// function updateExp() {
//     let mm = document.getElementById("exp-month").value;
//     let yy = document.getElementById("exp-year").value;
//     document.getElementById("display-exp").textContent =
//         (mm || "00") + "/" + (yy || "00");
// }

// document.getElementById("cvc").addEventListener("input", function () {
//     document.getElementById("display-cvc").textContent = this.value || "000";
// });
// document.querySelector("button").addEventListener("click", function () {
//     window.location.href = "thankyou.html";
// });
const nameInput = document.getElementById('name');
const numberInput = document.getElementById('number');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const cvcInput = document.getElementById('cvc');

const cardName = document.querySelector('.card-name');
const cardNumber = document.querySelector('.card-number');
const cardExpiry = document.querySelector('.card-expiry');
const cardCvc = document.querySelector('.card-cvc');

nameInput.addEventListener('input', () => {
  cardName.textContent = nameInput.value || 'JANE APPLESEED';
});

numberInput.addEventListener('input', () => {
  let formatted = numberInput.value.replace(/\D/g, '').substring(0,16);
  formatted = formatted.replace(/(.{4})/g, '$1 ').trim();
  cardNumber.textContent = formatted || '0000 0000 0000 0000';
});

monthInput.addEventListener('input', updateExpiry);
yearInput.addEventListener('input', updateExpiry);

function updateExpiry() {
  cardExpiry.textContent = 
    `${monthInput.value || '00'}/${yearInput.value || '00'}`;
}

cvcInput.addEventListener('input', () => {
  cardCvc.textContent = cvcInput.value || '000';
});

document.getElementById('card-form').addEventListener('submit', e => {
  e.preventDefault();
  document.querySelector('form').classList.add('hidden');
  document.querySelector('.thank-you').classList.remove('hidden');
});

document.getElementById('continue').addEventListener('click', () => {
  document.querySelector('.thank-you').classList.add('hidden');
  document.querySelector('form').classList.remove('hidden');
  document.getElementById('card-form').reset();
});
