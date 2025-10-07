
let themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
    
    document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener("click", toggleDarkMode);

const validateForm = () => {
  let containsErrors = false;

  const rsvpInputs = document.getElementById("rsvp-form").elements;

  let person = {
    name: rsvpInputs[0].value.trim(),
    university: rsvpInputs[1].value.trim(),
    email: rsvpInputs[2].value.trim()
  };
  
  if (person.name.length < 2) {
    containsErrors = true;
    rsvpInputs[0].classList.add("error");
  } else {
    rsvpInputs[0].classList.remove("error");
  }

  if (person.university.length < 2) {
    containsErrors = true;
    rsvpInputs[1].classList.add("error");
  } else {
    rsvpInputs[1].classList.remove("error");
  }

  if (person.email.length < 2) {
    containsErrors = true;
    rsvpInputs[2].classList.add("error");
  } else {
    rsvpInputs[2].classList.remove("error");
  }
  
  if (!containsErrors) {
    addParticipant(person); 
    toggleModal(person);

    for (let i = 0; i < rsvpInputs.length; i++) {
      if (rsvpInputs[i].type === "text" || rsvpInputs[i].type === "email") {
        rsvpInputs[i].value = "";
      }
    }
  }
};

const toggleModal = (person) => {
  const modal = document.getElementById("success-modal");
  const modalText = document.getElementById("modal-text");
  const modalImage = document.getElementById("modal-image");
  
  modal.style.display = "flex";
  modalText.textContent = `Thanks for RSVPing, ${person.name}! We can't wait to see you at the event!`;

  let rotateFactor = 0;

  const animateImage = () => {
    if (rotateFactor === 0) {
      rotateFactor = -10;
    } else {
      rotateFactor = 0;
    }
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
  }
  
  let intervalId = setInterval(animateImage, 500);
  setTimeout(() => {
    modal.style.display = "none";
    clearInterval(intervalId); 
  }, 5000);
    
};

const rsvpButton = document.getElementById("rsvp-button");

rsvpButton.addEventListener("click", (event) => {
  event.preventDefault(); 
  validateForm();         
});

const addParticipant = (person) => {
  const newParticipant = document.createElement("p");
  newParticipant.textContent = `🎟️ ${person.name} from ${person.university} has RSVP'd.`;

  const participantsDiv = document.getElementById("participants");
  participantsDiv.appendChild(newParticipant);
};



