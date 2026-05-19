async function postForm(url, data) {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Submission failed.');
    }

    return response.json();
}

function showFormResult(elementId, message, isSuccess = true) {
    const element = document.getElementById(elementId);
    if (!element) return;
    element.textContent = message;
    element.style.color = isSuccess ? '#ffffff' : '#ffdddd';
    element.style.background = isSuccess ? 'rgba(34, 139, 34, 0.9)' : 'rgba(255, 0, 0, 0.95)';
    element.style.padding = '12px 16px';
    element.style.borderRadius = '10px';
    element.style.marginTop = '16px';
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const data = {
            name: this.name.value.trim(),
            email: this.email.value.trim(),
            subject: this.subject.value.trim(),
            message: this.message.value.trim()
        };

        try {
            await postForm('/api/contact', data);
            showFormResult('contact-result', 'Message sent successfully. We will be in touch soon.');
            this.reset();
        } catch (error) {
            showFormResult('contact-result', 'Unable to send message. Please try again later.', false);
            console.error(error);
        }
    });
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const data = {
            firstName: this.firstName.value.trim(),
            lastName: this.lastName.value.trim(),
            phone: this.phone.value.trim(),
            email: this.email.value.trim(),
            registrationDate: this.registrationDate.value,
            gender: this.gender.value,
            location: this.location.value,
            course: this.course.value,
            reason: this.reason.value.trim()
        };

        try {
            await postForm('/api/register', data);
            showFormResult('register-result', 'Registration submitted successfully. Thank you for joining us.');
            this.reset();
        } catch (error) {
            showFormResult('register-result', 'Unable to submit registration. Please try again later.', false);
            console.error(error);
        }
    });
}
