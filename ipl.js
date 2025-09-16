document.addEventListener('DOMContentLoaded', () => {

    const newsArticles = [
    { title: 'New Teams Announced for Next Season!', content: 'Exciting news for all fans as two new franchises join the league.' },
    { title: 'Player Auction to be held in Dubai', content: 'The highly anticipated player auction will take place at the end of the year.' },
    { title: 'Top Players\' Transfer Window Opens', content: 'The transfer window is now open, allowing teams to trade players ahead of the new season.' }
];

function loadNews() {
    const newsContainer = document.getElementById('news-container');
    newsArticles.forEach(article => {
        const articleDiv = document.createElement('div');
        articleDiv.classList.add('news-article'); // You can also create a new style for this div

        const title = document.createElement('h3');
        title.textContent = article.title;
        title.classList.add('news-article-title'); // Add the new class here

        const content = document.createElement('p');
        content.textContent = article.content;
        content.classList.add('news-article-content'); // Add the new class here

        articleDiv.appendChild(title);
        articleDiv.appendChild(content);
        newsContainer.appendChild(articleDiv);
    });
}

// Ensure loadNews() is called on page load
document.addEventListener('DOMContentLoaded', loadNews);

    const teams = [
        { name: 'Mumbai Indians', logo: 'https://placehold.co/100x100?text=MI' },
        { name: 'Chennai Super Kings', logo: 'https://placehold.co/100x100?text=CSK' },
        { name: 'Royal Challengers Bengaluru', logo: 'https://placehold.co/100x100?text=RCB' },
        { name: 'Kolkata Knight Riders', logo: 'https://placehold.co/100x100?text=KKR' },
        { name: 'Rajasthan Royals', logo: 'https://placehold.co/100x100?text=RR' },
        { name: 'Punjab Kings', logo: 'https://placehold.co/100x100?text=PBKS' },
        { name: 'Sunrisers Hyderabad', logo: 'https://placehold.co/100x100?text=SRH' },
        { name: 'Lucknow Super Giants', logo: 'https://placehold.co/100x100?text=LSG' }
    ];

    // Function to load latest news from data
    const loadNews = () => {
        const newsContainer = document.getElementById('news-container');
        // Decision controls to check for element existence
        if (newsContainer) {
            // Iteration through the newsArticles array
            newsArticles.forEach(article => {
                const newsArticleElement = document.createElement('article');
                newsArticleElement.className = 'news-article';
                // String concatenation
                newsArticleElement.innerHTML = `
                    <h3>${article.title}</h3>
                    <p>${article.content}</p>
                `;
                newsContainer.appendChild(newsArticleElement);
            });
        }
    };

    // Function to dynamically load teams
    const loadTeams = () => {
        const teamsContainer = document.getElementById('teams-container');
        // Decision controls to check for element existence
        if (teamsContainer) {
            // Iteration through the teams array
            teams.forEach(team => {
                const teamElement = document.createElement('div');
                teamElement.className = 'team-card';
                // String concatenation
                teamElement.innerHTML = `
                    <img src="${team.logo}" alt="${team.name} Logo">
                    <h4>${team.name}</h4>
                `;
                teamsContainer.appendChild(teamElement);
            });
        }
    };

// New ticket booking form handling
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const nameInput = document.getElementById('booking-name');
            const emailInput = document.getElementById('booking-email');
            
            if (nameInput.value.length < 2) {
                alert("Please enter a valid name.");
                return;
            }

            if (!emailInput.value.includes('@')) {
                alert("Please enter a valid email address.");
                return;
            }
            
            const userName = nameInput.value;
            const userEmail = emailInput.value;
            
            alert(`Thank you, ${userName} for booking. You'll receive your payment link in your mail ${userEmail}. Please make the payment within 10 minutes or it'll be cancelled automatically.`);

            this.reset();
        });
    }

    // Form submission handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the form from submitting in the traditional way

            // Get form values using DOM access
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            // Decision controls: Check form validity
            if (nameInput.value.length < 2) {
                alert("Please enter a valid name."); // Dialog box
                return;
            }

            if (!emailInput.value.includes('@')) {
                alert("Please enter a valid email address."); // Dialog box
                return;
            }
           
            // Confirm dialog box
            const isConfirmed = confirm('Are you sure you want to submit the form?');

            // Decision controls
            if (isConfirmed) {
                // Simulating a successful submission (GET/POST)
                const formData = {
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value
                };

                // Store user's name in a cookie as a simple state
                document.cookie = `username=${encodeURIComponent(formData.name)};path=/;max-age=3600`;
               
                // Show a success alert
                alert(`Thank you, ${formData.name}! Your message has been sent.`);
               
                // Clear the form
                this.reset();
            } else {
                alert('Submission cancelled.');
            }
        });
    }

    // Call functions to load content on page load
    loadNews();
    loadTeams();
});