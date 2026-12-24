const amountInput = document.getElementById('donationAmount');
const amountLabel = document.getElementById('amountLabel');
const donationForm = document.getElementById('donationForm');
const donationMessage = document.getElementById('donationMessage');
const newsletterForm = document.getElementById('newsletter');
const newsletterMessage = document.getElementById('newsletterMessage');

document.querySelectorAll('.amount').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.amount').forEach((amountButton) => {
      amountButton.classList.remove('active');
    });

    button.classList.add('active');
    amountInput.value = button.dataset.amount;
    amountLabel.textContent = button.dataset.amount;
  });
});

amountInput.addEventListener('input', () => {
  amountLabel.textContent = amountInput.value || '0';
});

donationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  donationMessage.textContent =
    'Thank you for your generous intention! Connect this form to your payment provider to accept donations.';
});

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  newsletterMessage.textContent =
    'Thanks for your interest! Connect this form to your email platform to activate subscriptions.';
  newsletterForm.reset();
});
