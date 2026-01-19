document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm') as HTMLFormElement;
    const messageDiv = document.getElementById('message') as HTMLDivElement;

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = (document.getElementById('username') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;

        if (username === 'A&E_Eventia' && password === 'Eventia237') {

            messageDiv.textContent = 'Connexion réussie! Redirection...';
            messageDiv.className = 'message success';

           
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', username);

           
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
       
            messageDiv.textContent = 'Nom d\'utilisateur ou mot de passe incorrect!';
            messageDiv.className = 'message error';
        }
    });
});