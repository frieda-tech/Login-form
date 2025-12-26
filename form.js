document.addEventListener('DOMContentLoaded', () => {
	// Attach submit listeners to all forms on the page
	const forms = document.querySelectorAll('form');
	forms.forEach(form => {
		form.addEventListener('submit', function (e) {
			// remove previous error messages
			const prevErrors = this.querySelectorAll('.error-message');
			prevErrors.forEach(el => el.remove());

			const password = this.querySelector('#password');
			const confirm = this.querySelector('#confirm-password');

			// If it's a sign-up form (has confirm password), validate match and length
			if (confirm) {
				if (!password || password.value !== confirm.value) {
					e.preventDefault();
					showError(confirm, 'Passwords do not match');
					password && password.focus();
					return false;
				}
				if (password.value.length < 6) {
					e.preventDefault();
					showError(password, 'Password must be at least 6 characters');
					password.focus();
					return false;
				}
			}

			// Validation passed — show client-side success and clear the form
			e.preventDefault();
			// remove any previous success messages
			const prevSuccess = this.querySelectorAll('.success-message');
			prevSuccess.forEach(el => el.remove());

			const isSignUp = Boolean(confirm);
			const msg = isSignUp ? 'Sign up successful' : 'Login successful';
			showSuccess(this, msg);

			// Clear the form fields
			this.reset();

			// Optionally focus the first input after clearing
			const firstInput = this.querySelector('input');
			if (firstInput) firstInput.focus();

			return true;
		});
	});
});

function showError(input, message) {
	const div = document.createElement('div');
	div.className = 'error-message';
	div.textContent = message;
	input.insertAdjacentElement('afterend', div);
}

function showSuccess(form, message) {
	const div = document.createElement('div');
	div.className = 'success-message';
	div.setAttribute('role', 'status');
	div.setAttribute('aria-live', 'polite');
	div.textContent = message;

	// Insert at top of form for visibility
	form.insertAdjacentElement('afterbegin', div);

	// Remove the success message after a short delay
	setTimeout(() => {
		div.remove();
	}, 2500);
}

// Backwards-compatible inline handler (keeps existing HTML working).
function buttonClick() {
	// This function intentionally left simple — form submit is handled via listeners.
	return true;
}
