import { Evenement } from "./models/evenement.js";
import { Utilisateur } from "./models/utilisateur.js";
import { Inscription } from "./models/inscription.js";


let evenements: Evenement[] = [];
let utilisateurs: Utilisateur[] = [];
let inscriptions: Inscription[] = [];


document.addEventListener('DOMContentLoaded', function () {
    const currentPage = window.location.pathname;
    loadSampleData();

    if (currentPage.includes('dashboard.html')) {
        initializeDashboard();
    } else if (currentPage.includes('event_form.html')) {
        initializeEventForm();
    } else if (currentPage.includes('inscription_form.html')) {
        initializeInscriptionForm();
    } else {
        console.log("Initialisation de la page d'accueil");
        displayEventsOnHomePage();
    }
});

function loadSampleData() {
    console.log("Chargement des données depuis localStorage...");
    const savedEvents = localStorage.getItem('evenements');

    if (savedEvents) {
        loadDataFromStorage();
    } else {
        evenements = [
            new Evenement(1, "Conférence sur TypeScript", "Une conférence pour apprendre les bases de TypeScript", new Date("2027-06-15"), "Salle de conférence A", "conference", 50),
            new Evenement(2, "Atelier de développement web", "Apprenez à créer des sites web modernes", new Date("2027-07-20"), "Laboratoire informatique", "atelier", 25),
            new Evenement(3, "Tournoi de football", "Participez à notre tournoi annuel de football", new Date("2027-08-10"), "Stade municipal", "sport", 100),
            new Evenement(4, "Concert de musique", "Spectacle de musique live avec des artistes locaux", new Date("2027-09-05"), "Salle de concert", "musique", 200),
            new Evenement(5, "Atelier de peinture", "Découvrez votre talent artistique", new Date("2027-07-25"), "Salle d'art", "atelier", 15)
        ];
        utilisateurs = [
            new Utilisateur(1, "Alice Dupont", "alice@exemple.com"),
            new Utilisateur(2, "Bob Martin", "bob@exemple.com"),
            new Utilisateur(3, "Charlie Durand", "charlie@exemple.com"),
            new Utilisateur(4, "Diana Petit", "diana@exemple.com"),
            new Utilisateur(5, "Éric Bernard", "eric@exemple.com")
        ];
        inscriptions = [
            new Inscription(1, 1, new Date("2025-05-10")),
            new Inscription(1, 2, new Date("2025-05-12")),
            new Inscription(2, 1, new Date("2025-05-15")),
            new Inscription(2, 3, new Date("2025-05-18")),
            new Inscription(3, 2, new Date("2025-05-20")),
            new Inscription(3, 4, new Date("2025-05-22")),
            new Inscription(4, 1, new Date("2025-05-25")),
            new Inscription(4, 5, new Date("2025-05-28")),
            new Inscription(5, 3, new Date("2025-06-01"))
        ];
        evenements.forEach(event => {
            event.participant = inscriptions.filter(ins => ins.idEvent === event.idE).length;
        });

        saveDataToStorage();
    }

    console.log("Chargement des données terminé");
}

function initializeDashboard() {
    updateStats();
    renderChart();

    const searchInput = document.getElementById('searchInput') as HTMLInputElement;
    if (searchInput) {
        searchInput.addEventListener('input', filterEvents);
    }

    const logoutBtn = document.querySelector('.logout') as HTMLDivElement;
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    const listerEventsBtn = document.getElementById('btnLister') as HTMLAnchorElement;
    if (listerEventsBtn) {
        listerEventsBtn.addEventListener('click', function (e) {
            e.preventDefault();
            console.log("Clic sur 'Lister les événements'");
            afficherListeEvenements();
        });
    }

    const backToDashboardBtn = document.getElementById('backToDashboard') as HTMLButtonElement;
    if (backToDashboardBtn) {
        backToDashboardBtn.addEventListener('click', retournerDashboard);
    }
}


function afficherListeEvenements() {
    console.log("Affichage de la liste des événements");
    console.log("Nombre d'événements:", evenements.length);

    const header = document.querySelector('.header') as HTMLDivElement;
    const welcomeMessage = document.querySelector('.welcome-message') as HTMLDivElement;
    const statsContainer = document.querySelector('.stats-container') as HTMLDivElement;
    const chartContainer = document.querySelector('.chart-container') as HTMLDivElement;
    const eventsContainer = document.getElementById('eventsContainer') as HTMLDivElement;

    if (header) {
        header.style.display = 'none';
        console.log("Header masqué");
    }
    if (welcomeMessage) {
        welcomeMessage.style.display = 'none';
        console.log("Message de bienvenue masqué");
    }
    if (statsContainer) {
        statsContainer.style.display = 'none';
        console.log("Conteneur de statistiques masqué");
    }
    if (chartContainer) {
        chartContainer.style.display = 'none';
        console.log("Conteneur de graphique masqué");
    }
    if (eventsContainer) {
        eventsContainer.style.display = 'block';
        console.log("Conteneur d'événements affiché");
    }

    afficherEvenements();
}

function retournerDashboard() {
    console.log("Retour au dashboard");

    // Afficher les autres sections
    const header = document.querySelector('.header') as HTMLDivElement;
    const welcomeMessage = document.querySelector('.welcome-message') as HTMLDivElement;
    const statsContainer = document.querySelector('.stats-container') as HTMLDivElement;
    const chartContainer = document.querySelector('.chart-container') as HTMLDivElement;
    const eventsContainer = document.getElementById('eventsContainer') as HTMLDivElement;

    if (header) header.style.display = 'flex';
    if (welcomeMessage) welcomeMessage.style.display = 'block';
    if (statsContainer) statsContainer.style.display = 'flex';
    if (chartContainer) chartContainer.style.display = 'block';
    if (eventsContainer) eventsContainer.style.display = 'none';
}

function renderEvents(filteredEvents: Evenement[] = evenements) {
    const eventsList = document.getElementById('eventsList') as HTMLDivElement;
    if (!eventsList) return;

    eventsList.innerHTML = '';

    if (filteredEvents.length === 0) {
        eventsList.innerHTML = '<p>Aucun événement trouvé</p>';
        return;
    }

    filteredEvents.slice(0, 6).forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';

        const dateStr = event.date.toLocaleDateString('fr-FR');

        eventCard.innerHTML = `
                <div class="event-title">${event.titre}</div>
                <div class="event-details">
                    <p>Date: ${dateStr}</p>
                    <p>Lieu: ${event.lieu}</p>
                    <p>Participants: ${event.participant}/${event.capaciteMax}</p>
                </div>
                <div class="event-category">${event.categorie}</div>
            `;

        eventsList.appendChild(eventCard);
    });
}

function renderChart() {
    const chartContainer = document.getElementById('eventChart');
    if (!chartContainer) return;

    const categories: { [key: string]: number } = {};

    evenements.forEach(event => {
        if (!categories[event.categorie]) {
            categories[event.categorie] = 0;
        }
        categories[event.categorie]++;
    });

    chartContainer.innerHTML = '';

    const maxValue = Math.max(...Object.values(categories));

    Object.entries(categories).forEach(([category, count]) => {
        const barContainer = document.createElement('div');
        barContainer.style.display = 'flex';
        barContainer.style.flexDirection = 'column';
        barContainer.style.alignItems = 'center';
        barContainer.style.width = '60px';

        const bar = document.createElement('div');
        bar.style.width = '40px';
        bar.style.backgroundColor = '#3b82f6';
        bar.style.borderRadius = '4px 4px 0 0';
        bar.style.height = `${(count / maxValue) * 150}px`;
        bar.style.marginBottom = '5px';

        const label = document.createElement('div');
        label.textContent = category;
        label.style.fontSize = '12px';
        label.style.textAlign = 'center';

        barContainer.appendChild(bar);
        barContainer.appendChild(label);
        chartContainer.appendChild(barContainer);
    });
}

function updateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length >= 4) {
        statNumbers[0].textContent = evenements.length.toString();
        statNumbers[1].textContent = utilisateurs.length.toString();
        statNumbers[2].textContent = inscriptions.length.toString();
        statNumbers[3].textContent = '00'; 
    }
}

function afficherEvenements() {
    console.log("Tentative d'affichage des événements...");
    console.log("Nombre d'événements:", evenements.length);

    const container = document.getElementById('eventsList') as HTMLDivElement;
    if (!container) {
        console.error("Conteneur 'eventsList' non trouvé!");
        return;
    }

    container.innerHTML = '';

    if (evenements.length === 0) {
        container.innerHTML = '<p>Aucun événement trouvé</p>';
        console.log("Aucun événement à afficher");
        return;
    }


    const searchContainer = document.createElement('div');
    searchContainer.className = 'events-search';
    searchContainer.innerHTML = `
            <input type="text" id="eventsSearchInput" placeholder="Rechercher un événement...">
            <select id="categoryFilter">
                <option value="">Toutes les catégories</option>
                <option value="conference">Conférence</option>
                <option value="atelier">Atelier</option>
                <option value="sport">Sport</option>
                <option value="musique">Musique</option>
                <option value="autre">Autre</option>
            </select>
        `;
    container.appendChild(searchContainer);


    const eventsGrid = document.createElement('div');
    eventsGrid.className = 'events-grid';

    evenements.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';

     
        const isPast = event.estpasse();
        const isFull = event.estPlein();


        if (isPast) eventCard.classList.add('event-past');
        if (isFull) eventCard.classList.add('event-full');

        const dateStr = event.date.toLocaleDateString('fr-FR');
        const placesDisponibles = event.placesDisponibles();

        eventCard.innerHTML = `
                <div class="event-header">
                    <h3>${event.titre}</h3>
                    <span class="event-category">${event.categorie}</span>
                </div>
                <div class="event-body">
                    <p class="event-description">${event.description}</p>
                    <div class="event-details">
                        <div class="event-detail">
                            <span>${dateStr}</span>
                        </div>
                        <div class="event-detail">
                            <span>${event.lieu}</span>
                        </div>
                        <div class="event-detail">
                            <span>${event.participant}/${event.capaciteMax} participants</span>
                        </div>
                    </div>
                    <div class="event-status">
                        ${isPast ? '<span class="status-past">Événement passé</span>' :
                isFull ? '<span class="status-full">Complet</span>' :
                    `<span class="status-available">${placesDisponibles} places disponibles</span>`}
                    </div>
                </div>
                <div class="event-actions">
                    <button class="btn-edit" data-id="${event.idE}">Modifier</button>
                    <button class="btn-delete" data-id="${event.idE}">Supprimer</button>
                </div>
            `;

        eventsGrid.appendChild(eventCard);
    });

    container.appendChild(eventsGrid);

    const searchInput = document.getElementById('eventsSearchInput') as HTMLInputElement;
    const categoryFilter = document.getElementById('categoryFilter') as HTMLSelectElement;

    if (searchInput) {
        searchInput.addEventListener('input', () => filterEventsList());
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => filterEventsList());
    }

   
    const editButtons = container.querySelectorAll('.btn-edit');
    const deleteButtons = container.querySelectorAll('.btn-delete');

    editButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const eventId = Number((e.target as HTMLButtonElement).getAttribute('data-id'));
            editEvent(eventId);
        });
    });

    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const eventId = Number((e.target as HTMLButtonElement).getAttribute('data-id'));
            deleteEvent(eventId);
        });
    });

    console.log("Événements affichés avec succès");
}

function filterEventsList() {
    const searchInput = document.getElementById('eventsSearchInput') as HTMLInputElement;
    const categoryFilter = document.getElementById('categoryFilter') as HTMLSelectElement;

    if (!searchInput || !categoryFilter) return;

    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredEvents = evenements.filter(event => {
        const matchesSearch = event.titre.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm) ||
            event.lieu.toLowerCase().includes(searchTerm);
        const matchesCategory = !selectedCategory || event.categorie === selectedCategory;

        return matchesSearch && matchesCategory;
    });


    const eventsGrid = document.querySelector('.events-grid') as HTMLDivElement;
    if (!eventsGrid) return;

    eventsGrid.innerHTML = '';

    if (filteredEvents.length === 0) {
        eventsGrid.innerHTML = '<p>Aucun événement trouvé pour ces critères</p>';
        return;
    }

    filteredEvents.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';

       
        const isPast = event.estpasse();
        const isFull = event.estPlein();

       
        if (isPast) eventCard.classList.add('event-past');
        if (isFull) eventCard.classList.add('event-full');

        const dateStr = event.date.toLocaleDateString('fr-FR');
        const placesDisponibles = event.placesDisponibles();

        eventCard.innerHTML = `
                <div class="event-header">
                    <h3>${event.titre}</h3>
                    <span class="event-category">${event.categorie}</span>
                </div>
                <div class="event-body">
                    <p class="event-description">${event.description}</p>
                    <div class="event-details">
                        <div class="event-detail">
                            <img src="../../assets/icons/calendar.svg" alt="Date">
                            <span>${dateStr}</span>
                        </div>
                        <div class="event-detail">
                            <img src="../../assets/icons/location.svg" alt="Lieu">
                            <span>${event.lieu}</span>
                        </div>
                        <div class="event-detail">
                            <img src="../../assets/icons/users.svg" alt="Participants">
                            <span>${event.participant}/${event.capaciteMax} participants</span>
                        </div>
                    </div>
                    <div class="event-status">
                        ${isPast ? '<span class="status-past">Événement passé</span>' :
                isFull ? '<span class="status-full">Complet</span>' :
                    `<span class="status-available">${placesDisponibles} places disponibles</span>`}
                    </div>
                </div>
                <div class="event-actions">
                    <button class="btn-edit" data-id="${event.idE}">Modifier</button>
                    <button class="btn-delete" data-id="${event.idE}">Supprimer</button>
                </div>
            `;

        eventsGrid.appendChild(eventCard);
    });

    const editButtons = eventsGrid.querySelectorAll('.btn-edit');
    const deleteButtons = eventsGrid.querySelectorAll('.btn-delete');

    editButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const eventId = Number((e.target as HTMLButtonElement).getAttribute('data-id'));
            editEvent(eventId);
        });
    });

    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const eventId = Number((e.target as HTMLButtonElement).getAttribute('data-id'));
            deleteEvent(eventId);
        });
    });
}

function editEvent(eventId: number) {
    const event = evenements.find(e => e.idE === eventId);
    if (!event) {
        showMessage('Événement introuvable', 'error');
        return;
    }

    sessionStorage.setItem('editEventId', eventId.toString());
    window.location.href = './event_form.html';
}

function deleteEvent(eventId: number) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
        return;
    }

    const eventIndex = evenements.findIndex(e => e.idE === eventId);
    if (eventIndex === -1) {
        showMessage('Événement introuvable', 'error');
        return;
    }

    evenements.splice(eventIndex, 1);

    inscriptions = inscriptions.filter(i => i.idEvent !== eventId);
    saveDataToStorage();

    showMessage('Événement supprimé avec succès', 'success');

    afficherEvenements();
}

function filterEvents() {
    const searchInput = document.getElementById('searchInput') as HTMLInputElement;
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();

    const filteredEvents = evenements.filter(event =>
        event.titre.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.lieu.toLowerCase().includes(searchTerm) ||
        event.categorie.toLowerCase().includes(searchTerm)
    );

    renderEvents(filteredEvents);
}

function initializeInscriptionForm() {
    const inscriptionForm = document.getElementById('inscriptionForm') as HTMLFormElement;

    if (inscriptionForm) {
        inscriptionForm.addEventListener('submit', function (e) {
            e.preventDefault();
            inscrireUtilisateur();
        });
    }
}

function initializeEventForm() {
    const eventForm = document.getElementById('eventForm') as HTMLFormElement;

    const editEventId = sessionStorage.getItem('editEventId');
    if (editEventId) {
        const eventId = Number(editEventId);
        const event = evenements.find(e => e.idE === eventId);

        if (event) {
            (document.getElementById('titre') as HTMLInputElement).value = event.titre;
            (document.getElementById('description') as HTMLTextAreaElement).value = event.description;
            (document.getElementById('date') as HTMLInputElement).value = event.date.toISOString().split('T')[0];
            (document.getElementById('lieu') as HTMLInputElement).value = event.lieu;
            (document.getElementById('categorie') as HTMLSelectElement).value = event.categorie;
            (document.getElementById('capacite') as HTMLInputElement).value = event.capaciteMax.toString();

         
            const formTitle = document.querySelector('.event-form h2') as HTMLHeadingElement;
            if (formTitle) {
                formTitle.textContent = 'Modifier un évènement';
            }

            const submitButton = document.querySelector('.event-form button[type="submit"]') as HTMLButtonElement;
            if (submitButton) {
                submitButton.textContent = 'Mettre à jour';
            }
        }
        sessionStorage.removeItem('editEventId');
    }

    if (eventForm) {
        eventForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (editEventId) {
                updateEvenement(Number(editEventId));
            } else {
                creerEvenement();
            }
        });
    }
}

function updateEvenement(eventId: number) {
    const titre = (document.getElementById('titre') as HTMLInputElement).value.trim();
    const description = (document.getElementById('description') as HTMLTextAreaElement).value.trim();
    const dateStr = (document.getElementById('date') as HTMLInputElement).value;
    const lieu = (document.getElementById('lieu') as HTMLInputElement).value.trim();
    const categorie = (document.getElementById('categorie') as HTMLSelectElement).value;
    const capaciteMax = Number((document.getElementById('capacite') as HTMLInputElement).value);

    if (!titre || !description || !dateStr || !lieu || !categorie || isNaN(capaciteMax) || capaciteMax < 1) {
        showMessage('Veuillez remplir tous les champs obligatoires correctement.', 'error');
        return;
    }

    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date.getTime() < today.getTime()) {
        showMessage("La date de l'événement ne peut pas être dans le passé.", 'error');
        return;
    }

    try {
        const eventIndex = evenements.findIndex(e => e.idE === eventId);
        if (eventIndex === -1) {
            showMessage('Événement introuvable', 'error');
            return;
        }

        const eventToUpdate = evenements[eventIndex];

        eventToUpdate.titre = titre;
        eventToUpdate.description = description;
        eventToUpdate.date = date;
        eventToUpdate.lieu = lieu;
        eventToUpdate.categorie = categorie;
        eventToUpdate.capaciteMax = capaciteMax;

        if (capaciteMax < eventToUpdate.participant) {
            eventToUpdate.participant = capaciteMax;
            showMessage('La capacité a été réduite. Certains participants pourraient être affectés.', 'error');
        }


        saveDataToStorage();

        showMessage('Événement mis à jour avec succès !', 'success');

        const eventForm = document.getElementById('eventForm') as HTMLFormElement;
        if (eventForm) {
            eventForm.reset();
        }

        setTimeout(() => {
            window.location.href = './dashboard.html';
        }, 1500);

    } catch (error) {
        console.error('Erreur lors de la mise à jour de l\'événement :', error);
        showMessage('Une erreur est survenue lors de la mise à jour.', 'error');
    }
}

function creerEvenement() {
    const titre = (document.getElementById('titre') as HTMLInputElement).value.trim();
    const description = (document.getElementById('description') as HTMLTextAreaElement).value.trim();
    const dateStr = (document.getElementById('date') as HTMLInputElement).value;
    const lieu = (document.getElementById('lieu') as HTMLInputElement).value.trim();
    const categorie = (document.getElementById('categorie') as HTMLSelectElement).value;
    const capaciteMax = Number((document.getElementById('capacite') as HTMLInputElement).value);

    if (!titre || !description || !dateStr || !lieu || !categorie || isNaN(capaciteMax) || capaciteMax < 1) {
        showMessage('Veuillez remplir tous les champs obligatoires correctement.', 'error');
        return;
    }

    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date.getTime() < today.getTime()) {
        showMessage("La date de l'événement ne peut pas être dans le passé.", 'error');
        return;
    }

    try {
        const nouvelEvenement = new Evenement(
            evenements.length ? Math.max(...evenements.map(e => e.idE)) + 1 : 1,
            titre,
            description,
            date,
            lieu,
            categorie,
            capaciteMax,
            0 
        );

        evenements.push(nouvelEvenement);
        saveDataToStorage();

        showMessage('Événement créé avec succès !', 'success');

       
        const eventForm = document.getElementById('eventForm') as HTMLFormElement;
        if (eventForm) {
            eventForm.reset();
        }

        setTimeout(() => {
            window.location.href = './dashboard.html';
        }, 1500);

    } catch (error) {
        console.error('Erreur lors de la création de l\'événement :', error);
        showMessage('Une erreur est survenue lors de la création.', 'error');
    }
}

function inscrireUtilisateur() {
    const nom = (document.getElementById('nom') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const idEvent = Number((document.getElementById('category') as HTMLSelectElement).value);

    let event: Evenement | null = null;
    for (let i = 0; i < evenements.length; i++) {
        if (evenements[i].idE === idEvent) {
            event = evenements[i];
            break;
        }
    }

    if (!event) {
        showMessage('Événement introuvable', 'error');
        return;
    }

    if (event.estpasse()) {
        showMessage('Cet événement est déjà passé', 'error');
        return;
    }

    if (event.estPlein()) {
        showMessage('Cet événement est complet', 'error');
        return;
    }


    let user: Utilisateur | null = null;
    for (let i = 0; i < utilisateurs.length; i++) {
        if (utilisateurs[i].email === email) {
            user = utilisateurs[i];
            break;
        }
    }

    
    if (!user) {
        user = new Utilisateur(utilisateurs.length + 1, nom, email);
        utilisateurs.push(user);
    }

    
    for (let i = 0; i < inscriptions.length; i++) {
        if (inscriptions[i].userId === user.id && inscriptions[i].idEvent === idEvent) {
            showMessage('Vous êtes déjà inscrit à cet événement', 'error');
            return;
        }
    }

    inscriptions.push(new Inscription(idEvent, user.id, new Date()));
    event.participant++;

    saveDataToStorage();
    showMessage('Inscription réussie!', 'success');

   
    const inscriptionForm = document.getElementById('inscriptionForm') as HTMLFormElement;
    if (inscriptionForm) {
        inscriptionForm.reset();
    }
}

function showMessage(message: string, type: 'success' | 'error') {
    const notification = document.getElementById('notification') as HTMLDivElement;
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';

    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

function logout() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('username');
    window.location.href = '../../index.html';
}
function saveDataToStorage() {
    localStorage.setItem('evenements', JSON.stringify(evenements));
    localStorage.setItem('utilisateurs', JSON.stringify(utilisateurs));
    localStorage.setItem('inscriptions', JSON.stringify(inscriptions));
}

function loadDataFromStorage() {
    const evenementsData = localStorage.getItem('evenements');
    const utilisateursData = localStorage.getItem('utilisateurs');
    const inscriptionsData = localStorage.getItem('inscriptions');

    if (evenementsData) {
        const evenementsParsed = JSON.parse(evenementsData);
        evenements = evenementsParsed.map((e: any) => {
            const event = new Evenement(
                e.idE,
                e.titre,
                e.description,
                new Date(e.date),
                e.lieu,
                e.categorie,
                e.capaciteMax,
                e.participant,
            );
            return event;
        });
    }

    if (utilisateursData) {
        utilisateurs = JSON.parse(utilisateursData).map((u: any) => {
            return new Utilisateur(u.id, u.nom, u.email);
        });
    }

    if (inscriptionsData) {
        inscriptions = JSON.parse(inscriptionsData).map((i: any) => {
            return new Inscription(i.idEvent, i.userId, new Date(i.dateInscription));
        });
    }
}

let currentPageIndex = 0;
const eventsPerPage = 6;
let allAvailableEvents: Evenement[] = [];

function filterHomeEvents() {
    const container = document.getElementById('events-list-home') as HTMLDivElement;
    const searchInput = document.getElementById('homeSearchInput') as HTMLInputElement;
    const categoryFilter = document.getElementById('homeCategoryFilter') as HTMLSelectElement;

    if (!container) return;

    const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "";

    allAvailableEvents = evenements.filter(event => {
        const matchesSearch = event.titre.toLowerCase().includes(searchTerm) ||
                              event.description.toLowerCase().includes(searchTerm) ||
                              event.lieu.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !selectedCategory || event.categorie === selectedCategory;

        const isAvailable = !event.estPlein() && !event.estpasse();

        return matchesSearch && matchesCategory && isAvailable;
    });

    currentPageIndex = 0;

    if (allAvailableEvents.length === 0) {
        container.innerHTML = '<p>Aucun événement ne correspond à vos critères de recherche.</p>';
        document.getElementById('pagination-controls')!.style.display = 'none';
    } else {
        document.getElementById('pagination-controls')!.style.display = 'flex';
        displayEventsPage(currentPageIndex);
        renderPaginationControls();
    }
}

function displayEventsOnHomePage() {
    console.log("Affichage des événements sur la page d'accueil...");
    
    const searchInput = document.getElementById('homeSearchInput') as HTMLInputElement;
    const categoryFilter = document.getElementById('homeCategoryFilter') as HTMLSelectElement;

    if (searchInput) {
        searchInput.addEventListener('input', filterHomeEvents);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterHomeEvents);
    }

    filterHomeEvents();
}

function displayEventsPage(pageIndex: number) {
    const container = document.getElementById('events-list-home') as HTMLDivElement;
    container.innerHTML = ''; 

    
    const startIndex = pageIndex * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    const eventsToShow = allAvailableEvents.slice(startIndex, endIndex);

  
    eventsToShow.forEach(event => {
        const eventCard = createHomeEventCard(event);
        container.appendChild(eventCard);
    });
}

function renderPaginationControls() {
    const prevButton = document.getElementById('prev-events') as HTMLButtonElement;
    const nextButton = document.getElementById('next-events') as HTMLButtonElement;

    const totalPages = Math.ceil(allAvailableEvents.length / eventsPerPage);

    prevButton.disabled = currentPageIndex === 0;


    nextButton.disabled = currentPageIndex >= totalPages - 1;
    prevButton.onclick = goToPreviousPage;
    nextButton.onclick = goToNextPage;
}

function goToPreviousPage() {
    if (currentPageIndex > 0) {
        currentPageIndex--;
        displayEventsPage(currentPageIndex);
        renderPaginationControls();
    }
}

function goToNextPage() {
    const totalPages = Math.ceil(allAvailableEvents.length / eventsPerPage);
    if (currentPageIndex < totalPages - 1) {
        currentPageIndex++;
        displayEventsPage(currentPageIndex);
        renderPaginationControls(); // Mettre à jour l'état des boutons
    }
}

let selectedEvent: Evenement | null = null;

function createHomeEventCard(event: Evenement): HTMLDivElement {
    const eventCard = document.createElement('div');
    eventCard.className = 'home-event-card';

    const dateStr = event.date.toLocaleDateString('fr-FR');
    const placesDisponibles = event.placesDisponibles();

    eventCard.innerHTML = `
        <div class="home-event-header">
            <h3>${event.titre}</h3>
            <span class="home-event-category">${event.categorie}</span>
        </div>
        <div class="home-event-body">
            <p class="home-event-description">${event.description}</p>
            <div class="home-event-details">
                <p><strong>Date:</strong> ${dateStr}</p>
                <p><strong>Lieu:</strong> ${event.lieu}</p>
                <p><strong>Places restantes:</strong> ${placesDisponibles}</p>
            </div>
        </div>
        <div class="home-event-footer">
            <button class="btn-inscrire" data-event-id="${event.idE}">S'inscrire</button>
        </div>
    `;
    const inscrireBtn = eventCard.querySelector('.btn-inscrire') as HTMLButtonElement;
    if (inscrireBtn) {
        inscrireBtn.addEventListener('click', function() {
            const eventId = Number(this.getAttribute('data-event-id'));
            openInscriptionModal(eventId);
        });
    }

    return eventCard;
}

function openInscriptionModal(eventId: number) {
    selectedEvent = evenements.find(e => e.idE === eventId)||null;
    
    if (!selectedEvent) {
        showMessage('Événement introuvable', 'error');
        return;
    }

    const modalEventTitle = document.getElementById('modalEventTitle') as HTMLHeadingElement;
    const modalEventDetails = document.getElementById('modalEventDetails') as HTMLParagraphElement;
    
    if (modalEventTitle && modalEventDetails) {
        modalEventTitle.textContent = selectedEvent.titre;
        modalEventDetails.innerHTML = `
            <strong>Date:</strong> ${selectedEvent.date.toLocaleDateString('fr-FR')}<br>
            <strong>Lieu:</strong> ${selectedEvent.lieu}<br>
            <strong>Places disponibles:</strong> ${selectedEvent.placesDisponibles()}
        `;
    }

    const modal = document.getElementById('inscriptionModal') as HTMLDivElement;
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeInscriptionModal() {
    const modal = document.getElementById('inscriptionModal') as HTMLDivElement;
    if (modal) {
        modal.style.display = 'none';
    }
    
  
    const form = document.getElementById('modalInscriptionForm') as HTMLFormElement;
    if (form) {
        form.reset();
    }
    
    selectedEvent = null;
}

function processModalInscription() {
    if (!selectedEvent) {
        showMessage('Aucun événement sélectionné', 'error');
        return;
    }

    const event = selectedEvent;

    const nom = (document.getElementById('modalNom') as HTMLInputElement).value.trim();
    const email = (document.getElementById('modalEmail') as HTMLInputElement).value.trim();

    if (!nom || !email) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }


    let user = utilisateurs.find(u => u.email === email);
    
  
    if (!user) {
        user = new Utilisateur(
            utilisateurs.length > 0 ? Math.max(...utilisateurs.map(u => u.id)) + 1 : 1,
            nom,
            email
        );
        utilisateurs.push(user);
    }
    const registeredUser = user;

    const alreadyRegistered = inscriptions.some(i => 
        i.idEvent === event.idE && i.userId === registeredUser.id 
    );
    
    if (alreadyRegistered) {
        showMessage('Vous êtes déjà inscrit à cet événement', 'error');
        closeInscriptionModal();
        return;
    }

  
    inscriptions.push(new Inscription(event.idE, registeredUser.id, new Date())); // Utiliser 'registeredUser'
    event.participant++;
    
 
    saveDataToStorage();
    
    showMessage(`Inscription réussie à l'événement "${event.titre}"!`, 'success');
    
    closeInscriptionModal();
    
    displayEventsOnHomePage();
}

document.addEventListener('DOMContentLoaded', function() {
   
    const closeModalBtn = document.querySelector('.close-modal') as HTMLSpanElement;
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeInscriptionModal);
    }
    
    const cancelBtn = document.querySelector('.btn-cancel') as HTMLButtonElement;
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeInscriptionModal);
    }
    
    const modalForm = document.getElementById('modalInscriptionForm') as HTMLFormElement;
    if (modalForm) {
        modalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processModalInscription();
        });
    }
    
    const modal = document.getElementById('inscriptionModal') as HTMLDivElement;
    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeInscriptionModal();
            }
        });
    }
});

let filteredHomeEvents: Evenement[] = [];
