const workoutsData = [
  {
    id: "w1",
    title: "Bodyweight Squat & Lunge Circuit",
    category: "Strength",
    duration: "20 mins",
    level: "Beginner",
    description: "Do 3 sets of 10 squats, 8 reverse lunges on each side, and 20-second wall sits."
  },
  {
    id: "w2",
    title: "Brisk Walk & Step Intervals",
    category: "Cardio",
    duration: "25 mins",
    level: "Beginner",
    description: "Walk at a comfortable pace for 3 minutes, then march quickly or use the stairs for 1 minute. Repeat."
  },
  {
    id: "w3",
    title: "Morning Spine & Hip Mobility Flow",
    category: "Mobility",
    duration: "15 mins",
    level: "All Levels",
    description: "Try cat-cow stretches, gentle twists, hip flexor stretches, and shoulder rolls to loosen up."
  },
  {
    id: "w4",
    title: "Incline Push-Up & Plank Core",
    category: "Strength",
    duration: "18 mins",
    level: "Beginner",
    description: "Do push-ups against a sturdy counter or bench, then hold a forearm plank for 20 seconds."
  },
  {
    id: "w5",
    title: "Low-Impact Living Room Cardio",
    category: "Cardio",
    duration: "20 mins",
    level: "Beginner",
    description: "Move without jumping. Try step jacks, marching with high knees, and shadow boxing."
  },
  {
    id: "w6",
    title: "Evening Hamstring & Neck Release",
    category: "Mobility",
    duration: "12 mins",
    level: "All Levels",
    description: "Relax with seated hamstring and calf stretches, followed by slow breathing."
  }
];

function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      primaryNav.classList.toggle("open");
      const menuIsOpen = primaryNav.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", menuIsOpen);
    });
  }
}

function updateFooterMetadata() {
  const yearElement = document.getElementById("currentYear");
  const dateElement = document.getElementById("lastModified");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  if (dateElement) {
    dateElement.textContent = "Last Modified: " + document.lastModified;
  }
}

function initWaterTracker() {
  const addButton = document.getElementById("addWaterBtn");
  const resetButton = document.getElementById("resetWaterBtn");
  const waterStatus = document.getElementById("waterStatus");

  if (!addButton || !resetButton || !waterStatus) {
    return;
  }

  let glasses = Number(localStorage.getItem("fitlifeWaterGlasses")) || 0;

  function showWaterStatus() {
    if (glasses === 0) {
      waterStatus.textContent = "You have logged 0 of 8 glasses today. Start with your first glass!";
    } else if (glasses < 8) {
      const remaining = 8 - glasses;
      waterStatus.textContent = "You have logged " + glasses + " glass(es). " + remaining + " more to reach your goal.";
    } else {
      waterStatus.textContent = "Goal reached! You have logged " + glasses + " glasses of water.";
    }
  }

  showWaterStatus();

  addButton.addEventListener("click", function () {
    glasses = glasses + 1;
    localStorage.setItem("fitlifeWaterGlasses", glasses);
    showWaterStatus();
  });

  resetButton.addEventListener("click", function () {
    glasses = 0;
    localStorage.setItem("fitlifeWaterGlasses", glasses);
    showWaterStatus();
  });
}

function getSavedFavorites() {
  const savedItems = localStorage.getItem("fitlifeFavorites");

  if (savedItems) {
    return JSON.parse(savedItems);
  }

  return [];
}

function toggleFavoriteWorkout(workoutId) {
  let favorites = getSavedFavorites();

  if (favorites.includes(workoutId)) {
    favorites = favorites.filter(function (id) {
      return id !== workoutId;
    });
  } else {
    favorites.push(workoutId);
  }

  localStorage.setItem("fitlifeFavorites", JSON.stringify(favorites));
}

function initWorkoutLibrary() {
  const workoutGrid = document.getElementById("workoutGrid");
  const favoriteSummary = document.getElementById("favoriteSummary");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!workoutGrid) {
    return;
  }

  let activeCategory = "all";

  function showWorkouts() {
    const favorites = getSavedFavorites();
    let filteredWorkouts = [];

    if (favoriteSummary) {
      favoriteSummary.textContent = "Saved Favorites: " + favorites.length;
    }

    if (activeCategory === "all") {
      filteredWorkouts = workoutsData;
    } else if (activeCategory === "favorites") {
      filteredWorkouts = workoutsData.filter(function (workout) {
        return favorites.includes(workout.id);
      });
    } else {
      filteredWorkouts = workoutsData.filter(function (workout) {
        return workout.category === activeCategory;
      });
    }

    if (filteredWorkouts.length === 0) {
      workoutGrid.innerHTML = '<p class="status-message">You have not saved any workouts yet. Choose a routine and click Save Routine.</p>';
      return;
    }

    workoutGrid.innerHTML = "";

    filteredWorkouts.forEach(function (workout) {
      const isSaved = favorites.includes(workout.id);
      let buttonText = "Save Routine";
      let buttonStyle = "btn btn-secondary";

      if (isSaved) {
        buttonText = "Saved to Favorites";
        buttonStyle = "btn btn-primary";
      }

      const workoutCard = document.createElement("article");
      workoutCard.className = "card";
      workoutCard.innerHTML =
        '<div>' +
          '<span class="meta-tag">' + workout.category + " &bull; " + workout.duration + "</span>" +
          "<h3>" + workout.title + "</h3>" +
          "<p>" + workout.description + "</p>" +
        "</div>";

      const saveButton = document.createElement("button");
      saveButton.type = "button";
      saveButton.className = buttonStyle + " fav-toggle";
      saveButton.textContent = buttonText;
      saveButton.addEventListener("click", function () {
        toggleFavoriteWorkout(workout.id);
        showWorkouts();
      });

      workoutCard.appendChild(saveButton);
      workoutGrid.appendChild(workoutCard);
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
      activeCategory = button.dataset.category;
      showWorkouts();
    });
  });

  showWorkouts();
}

function initWellnessForm() {
  const wellnessForm = document.getElementById("wellnessForm");
  const planResult = document.getElementById("planResult");

  if (!wellnessForm || !planResult) {
    return;
  }

  wellnessForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const memberName = document.getElementById("memberName").value.trim();
    const primaryGoal = document.getElementById("primaryGoal").value;
    const sleepHours = Number(document.getElementById("sleepHours").value);
    const personalNote = document.getElementById("personalNote").value.trim();
    const habitCheckboxes = document.querySelectorAll('input[name="habits"]:checked');
    const selectedHabits = [];

    habitCheckboxes.forEach(function (checkbox) {
      selectedHabits.push(checkbox.value);
    });

    let goalTip = "Try to move for at least 20 minutes, three times this week.";

    if (primaryGoal === "energy") {
      goalTip = "Drink water, get some morning light, and try a 15-minute walk.";
    } else if (primaryGoal === "strength") {
      goalTip = "Try two full-body strength sessions this week, with rest between them.";
    } else if (primaryGoal === "weight") {
      goalTip = "Try to include different food groups in your meals and stay active.";
    } else if (primaryGoal === "sleep") {
      goalTip = "Put screens away before bed and try to wake up at a regular time.";
    }

    let sleepAdvice = "You reported " + sleepHours + " hours of sleep. Keep a regular sleep routine.";

    if (sleepHours < 7) {
      sleepAdvice = "You reported " + sleepHours + " hours of sleep. You could try going to bed 30 minutes earlier.";
    }

    let habitsText = "You have not selected a habit yet. Start with one small change.";

    if (selectedHabits.length > 0) {
      habitsText = selectedHabits.join(", ");
    }

    let checkInCount = Number(localStorage.getItem("fitlifeCheckinCount")) || 0;
    checkInCount = checkInCount + 1;
    localStorage.setItem("fitlifeCheckinCount", checkInCount);

    let noteMarkup = "";
    if (personalNote !== "") {
      noteMarkup = "<p><strong>Your Motivation Reminder:</strong> " + personalNote + "</p>";
    }

    planResult.innerHTML =
      '<div class="result-card">' +
        "<h3>Welcome, " + memberName + "! Your Plan Is Saved</h3>" +
        "<p><strong>Recommended Focus:</strong> " + goalTip + "</p>" +
        "<p><strong>Sleep Feedback:</strong> " + sleepAdvice + "</p>" +
        "<p><strong>Weekly Habits Selected:</strong> " + habitsText + "</p>" +
        noteMarkup +
        "<p><strong>Total Wellness Check-Ins Completed:</strong> " + checkInCount + "</p>" +
      "</div>";
  });
}

setupNavigation();
updateFooterMetadata();
initWaterTracker();
initWorkoutLibrary();
initWellnessForm();
