document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const status = document.getElementById('statusMsg');

    // Requirement: Input validation [cite: 29]
    if (user === '' || pass === '') {
        status.style.color = 'red';
        status.innerText = 'Error: Fields cannot be empty.'; // [cite: 30]
    } else if (user !== 'admin' || pass !== '1234') {
        status.style.color = 'red';
        status.innerText = 'Error: Wrong credentials.'; // [cite: 30]
    } else {
        status.style.color = 'green';
        status.innerText = 'Login Successful!'; // [cite: 30]
    }
});
// Validation logic added
