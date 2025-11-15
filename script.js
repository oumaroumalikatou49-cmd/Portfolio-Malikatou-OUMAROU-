document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('contactForm');
    const validationMessage = document.getElementById('validation-message');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        if (form.checkValidity()) {
            validationMessage.textContent = "Merci ! Votre message a été simulé avec succès.";
            validationMessage.style.backgroundColor = 'rgba(160, 32, 240, 0.5)';
            validationMessage.style.color = 'white';
            validationMessage.classList.remove('hidden');

            setTimeout(() => {
                form.reset();
                validationMessage.classList.add('hidden');
            }, 3000);
        } else {
            validationMessage.textContent = "Veuillez remplir tous les champs obligatoires.";
            validationMessage.style.backgroundColor = 'red';
            validationMessage.style.color = 'white';
            validationMessage.classList.remove('hidden');
        }
    });

    const prenomElement = document.getElementById('prenom-dyn');
    if(prenomElement) {
        prenomElement.style.color = 'var(--color-accent)'; 
    }
    
    console.log("Portfolio chargé et JavaScript opérationnel !");
});
