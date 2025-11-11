
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const num = document.getElementById("num").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messages = document.getElementById("messages").value.trim();


  const nameError = document.getElementById("nameError");
  const numError = document.getElementById("numError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const consentError = document.getElementById("consentError");
  const messagesError = document.getElementById("messagesError");


  const checkUsername = document.getElementById("checkUsername");
  const checkInfo = document.getElementById("checkInfo");

  // clear old error messages
  nameError.innerHTML = "";
  numError.innerHTML = "";
  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  messagesError.innerHTML = "";
  consentError.innerHTML = "";
 

  let isValid = true;

  if (name.length === 0) {
    nameError.innerHTML = "Name is required";
    isValid = false;
  }

  if (num.length === 0) {
    numError.innerHTML = "Number is required";
    isValid = false;
  }

  if (email.length === 0) {
    emailError.innerHTML = "Email is required";
    isValid = false;
  }

  if (password.length === 0) {
    passwordError.innerHTML = "Password is required";
    isValid = false;
  }

  if (messages.length === 0) {
    messagesError.innerHTML = "Messages is required";
    isValid = false;
  }

  if (!checkUsername.checked || !checkInfo.checked) {
    consentError.innerHTML = "You must agree to all consents";
    isValid = false;
  }

   if(isValid) {
  window.location.href = "index.html";
  isValid = true
}


  return isValid;
}


//Js Array and Loop
const movies = [
  {
    title: "Ejen Ali the Movie 2",
    genre: "Action, Spy, Animation, Comedy",
    audio: "Malay",
    subtitles: "English, Chinese",
    duration: "1 hour 55 minutes",
    showtimes: "10:00AM, 1:30PM, 4:00PM, 6:30PM",
    image: "Images/Ejen3.jpeg",
    description: "Agent Ali: The Movie 2 follows Ali, who is chosen as the pilot for Project Satria, a new armor suit powered by AI. Cyberaya’s peace is threatened by Neonimus, a mysterious hacker, while former agent Rizwan warns Ali of an even greater threat."
  },
  {
    title: "Mission: Impossible - The Final Reckoning",
    genre: "Action,Spy,Adventure,Thriller",
    audio: "English",
    subtitles: "English, Chinese",
    duration: "2 hour 49 minutes",
    showtimes: "11:00AM, 2:00PM, 5:00PM, 8:00PM",
    image: "Images/Mision.webp",
    description: "Mission: Impossible - The Final Reckoning is hunt and the IMF pursue a dangerous AI called the Entity that's infiltrated global intelligence. With governments and a figure from his past in pursuit, Hunt races to stop it from forever changing the world"
  },
  {
    title: "From the World of John Wick: Ballerina",
    genre: "Action,Martial Arts,Gun Fight,Thriller",
    audio: "English",
    subtitles: "English, Chinese",
    duration: "2 hour 5 minutes",
    showtimes: "12:30PM, 2:40PM, 5:00PM, 7:30PM",
    image: "Images/johnwick.jpg",
    description: "From the World of John Wick: Ballerina, Ballerina is a John Wick spin-off about a young woman named Eve Macarro who, after her father is murdered, is trained by the Ruska Roma to become a ballerina and assassin. Years later, driven by vengeance, she sets out on a mission to hunt down the people responsible for her family's death."
  },
  {
    title: "Weapons",
    genre: "Dark Comedy,Horror,Mystery,Witch Horror",
    audio: "English",
    subtitles: "English, Chinese",
    duration: "2 hour 8 minutes",
    showtimes: "2:00PM, 5:00PM, 7:30PM, 10:00PM",
    image: "Images/Weapon.jpg",
    description: "Weapons is about a community thrown into chaos after all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance."
  },
  {
    title: "Demon Slayer: Infinity Castle",
    genre: "Action,Adventure,Supernatural Fantasy,Shonen,Anime",
    audio: "Japanese",
    subtitles: "English, Chinese",
    duration: "2 hour 35 minutes",
    showtimes: "2:00PM, 5:00PM, 7:30PM, 10:00PM",
    image: "Images/demon.jpg",
    description: "The Infinity Castle arc is the final battle of the series where the Demon Slayer Corps infiltrates Muzan's Infinity Castle to defeat him. The Demon Slayers are separated and forced to fight powerful Upper Rank demons, including Tanjiro and Giyu vs. Akaza, Zenitsu vs. Kaigaku, and Kanao in a desperate attempt to avenge Shinobu against Doma. While battling, Tanjiro unlocks a new technique by seeing his opponent's inner workings, and Tamayo's plan to turn Muzan human is put into action. "
  },
  {
    title: "Ne Zha 2",
    genre: "Action,Adventure,Fantasy,Computer Animation, Martial Arts,",
    audio: "Mandarin",
    subtitles: "English, Chinese",
    duration: "2 hour 24 minutes",
    showtimes: "2:00PM, 5:00PM, 7:30PM, 10:00PM",
    image: "Images/Nezha.webp",
    description: "Ne Zha 2 begins immediately after the first film, where Ne Zha and Ao Bing's physical bodies are destroyed but their souls are saved by Master Taiyi Zhenren using the Seven-Colored Sacred Lotus. When the Dragon King of the East Sea, Ao Guang, attacks Chentang Pass believing his son is dead, Ao Bing's new body disintegrates in battle. To stop the conflict, a truce is made: Ne Zha and Ao Bing must share Ne Zha's body to undertake three trials to become immortals and gain a potion to restore Ao Bing's body."
  },
  {
    title: "Five Nights at Freddy's",
    genre: "Supernatural Horror,Horror,Mystery,Thriller",
    audio: "English",
    subtitles: "English, Chinese",
    duration: "1 hour 49 minutes",
    showtimes: "10:00AM, 1:30PM, 4:00PM, 6:30PM",
    image: "Images/Five.webp",
    description: "Five Nights at Freddy's involves a troubled security guard, Mike Schmidt, who takes a night job at an abandoned family entertainment center to support his younger sister, Abby. While working the night shift, Mike discovers that the animatronic characters—Freddy, Bonnie, Chica, and Foxy—are possessed by the souls of children abducted decades earlier and come to life after midnight, making him fight to survive five nights at the restaurant."
  },
  {
    title: "John Wick: Chapter 4",
    genre: "Action,Crime,Thriller,Gun Fight",
    audio: "English",
    subtitles: "English, Chinese",
    duration: "2 hour 49 minutes",
    showtimes: "11:00AM, 2:00PM, 5:00PM, 8:00PM",
    image: "Images/C4.jpg",
    description: "John Wick: Chapter 4 follows John Wick as he searches for a way to defeat the High Table and earn his freedom. To do this, he must face a new, powerful enemy—the Marquis Vincent Bisset de Gramont—who enlists a series of global assassins and old friends, including the blind assassin Caine, to hunt him down. The film culminates in a climactic duel in Paris that will determine Wick's fate and freedom."
  }
];

document.addEventListener('DOMContentLoaded', function () {
  const movieList = document.getElementById("movieList");

  movies.forEach(movie => {
    const cardHTML = `
      <div class="col-md-3 d-flex pb-3">
        <div class="card movie-card shadow h-100">
          <img src="${movie.image}" class="card-img-top" alt="${movie.title}">
          <div class="card-body d-flex flex-column bg-dark text-white">
            <h5 class="card-title">${movie.title}</h5>
            <p class="card-text">Genre: ${movie.genre}</p>
            <p class="card-text">Audio: ${movie.audio}</p>
            <p class="card-text">Sub: ${movie.subtitles}</p>
            <p class="card-text">Duration: ${movie.duration}</p>
            <p class="card-text">Showtimes: ${movie.showtimes}</p>
            <div class="mt-auto d-flex gap-3">
              <a href="#" class="btn btn-primary" data-bs-toggle="tooltip" title="For Booking a seat">Book Now</a>
              <button type="button" class="btn btn-secondary" 
                data-bs-container="body" data-bs-toggle="popover" data-bs-placement="top" 
                data-bs-content="${movie.description}">
                About Movie
              </button>
            </div>    
          </div>
        </div>
      </div>
    `;
    movieList.innerHTML += cardHTML;
  });

  // Initialize Bootstrap tooltips and popovers
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(el => new bootstrap.Tooltip(el));

  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.map(el => new bootstrap.Popover(el));
});

