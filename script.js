// ===========================
// USERS DATABASE (temporary)
// ===========================
const users = [

  {
    username: "neha",
    password: "1234",
    role: "owner"
  },

  {
    username: "rahul",
    password: "5678",
    role: "viewer"
  },

  {
    username: "priya",
    password: "9999",
    role: "viewer"
  }

];


// ===========================
// LOGIN
// ===========================

function login() {

  const name = document
    .getElementById("name")
    .value
    .trim()
    .toLowerCase();

  const password =
    document.getElementById("password").value;


  const foundUser = users.find(user =>

    user.username === name &&
    user.password === password

  );


  if (!foundUser) {

    document.getElementById("error").innerText =
      "Wrong username or password";

    return;
  }


 localStorage.setItem(
  "currentUser",
  foundUser.username
);

localStorage.setItem(
  "currentRole",
  foundUser.role
);


  showContent(foundUser.username);
}



// ===========================
// SHOW CONTENT
// ===========================
function showContent(name) {

  document.getElementById("loginPage")
    .style.display = "none";

  document.getElementById("content")
    .style.display = "flex";


  document.getElementById("welcome").innerText =

    "Welcome " + name + " 🌱";


  const role =
    localStorage.getItem("currentRole");


  // HIDE CREATE POST FOR VIEWERS

  if (role === "viewer") {

    document.getElementById("postCreator")
      .style.display = "none";
  }


  loadPosts();
}


// ===========================
// LOGOUT
// ===========================

function logout() {

  localStorage.removeItem("currentUser");

  localStorage.removeItem("currentRole");

  location.reload();
}



// ===========================
// DARK MODE
// ===========================

function toggleDarkMode() {

  document.body.classList.toggle("dark");

}



// ===========================
// ADD POST
// ===========================
function addPost() {

  const title =
    document.getElementById("title").value;

  const text =
    document.getElementById("postText").value;


  const allowedUsers =
    document.getElementById("allowedUsers")
    .value
    .toLowerCase()
    .split(",");


  const currentUser =
    localStorage.getItem("currentUser");


  if (title === "" || text === "")
    return;


  let posts =
    JSON.parse(
      localStorage.getItem("posts")
    ) || [];


  posts.unshift({

    owner: currentUser,

    title: title,

    text: text,

    allowedUsers: allowedUsers,   // NEW

    time: new Date().toLocaleString()

  });


  localStorage.setItem(
    "posts",
    JSON.stringify(posts)
  );


  document.getElementById("title").value = "";

  document.getElementById("postText").value = "";

  document.getElementById("allowedUsers").value = "";


  loadPosts();
}


// ===========================
// LOAD POSTS
// ===========================
function loadPosts() {

  const currentUser =
    localStorage.getItem("currentUser");

  const posts =
    JSON.parse(
      localStorage.getItem("posts")
    ) || [];

  const container =
    document.getElementById("posts");

  container.innerHTML = "";


  const visiblePosts = posts.filter(post =>

    post.owner === currentUser ||

    (post.allowedUsers &&
     post.allowedUsers.includes(currentUser))

  );


  visiblePosts.forEach((post, index) => {

    const div =
      document.createElement("div");

    div.className = "post-card";

    let deleteButton = "";


    if (post.owner === currentUser) {

      deleteButton =

      `<button onclick="deletePost(${index})">

         Delete

       </button>`;
    }

div.innerHTML = `

      <h4>${post.title}</h4>

      <p class="preview-text">

        ${post.text.substring(0,80)}...

      </p>

      <small>${post.time}</small>

      <br><br>

      <button onclick="openPost('${post.title}', '${post.text}')">

         Open

      </button>

      ${deleteButton}

    `;

    container.appendChild(div);

  });

}
// ===========================
// AUTO LOGIN
// ===========================

window.onload = function () {

  const user =
    localStorage.getItem("currentUser");


  if (user) {

    showContent(user);

  }

};

function deletePost(index) {

  let posts =
    JSON.parse(
      localStorage.getItem("posts")
    ) || [];


  posts.splice(index, 1);


  localStorage.setItem(
    "posts",
    JSON.stringify(posts)
  );


  loadPosts();
}


function openPost(title, text){

  document.getElementById("noteModal")
    .style.display = "flex";


  document.getElementById("modalTitle")
    .innerText = title;


  document.getElementById("modalText")
    .innerText = text;
}



function closePost(){

  document.getElementById("noteModal")
    .style.display = "none";

}