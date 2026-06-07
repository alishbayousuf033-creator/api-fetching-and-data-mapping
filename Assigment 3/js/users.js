const API_URL = "https://jsonplaceholder.typicode.com/users";
const usersSection = document.getElementById("usersSection");

const fetchUsers = async () => {
  try {
    const response = await fetch(API_URL);
    const usersData = await response.json();
    mapUsers(usersData);
  } catch (error) {
    console.error("Error fetching data:", error);
    usersSection.innerHTML = "<p>Something went wrong while loading users.</p>";
  }
};

const mapUsers = (usersData) => {
  let cardsHTML = "";

  usersData.forEach((user, index) => {
    const avatarId = index + 10; 

    cardsHTML += `
      <div class="user-card">
        <div class="card-header"></div>
        <div class="card-body">
          <img 
            src="https://i.pravatar.cc/150?img=${avatarId}" 
            alt="${user.name}" 
            class="avatar" 
          />
          <h2 class="name">${user.name}</h2>
          <p class="role">${user.email}</p>
          
          <p class="bio">
            Working at <strong>${user.company.name}</strong>. Catchphrase: "${user.company.catchPhrase}"
          </p>

          <div class="stats">
            <div class="stat">
              <h3>${user.address.city}</h3>
              <p>City</p>
            </div>
            <div class="stat">
              <h3>${user.id * 7}</h3> <p>Projects</p>
            </div>
          </div>

          <a href="#" class="btn">Connect</a>
        </div>
      </div>
    `;
  });

  usersSection.innerHTML = cardsHTML;
};

fetchUsers();