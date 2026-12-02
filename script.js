const postForm = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const authorInput = document.getElementById("post-author");
const contentInput = document.getElementById("post-content");
const postsContainer = document.getElementById("posts-container");
const formHeading = document.getElementById("new-post-heading");
const submitButton = postForm.querySelector('button[type="submit"]');

let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];
let editingPostId = null;

// Let JavaScript display a custom error beside each field.
postForm.noValidate = true;

const fields = [
  { input: titleInput, errorId: "title-error", message: "Please enter a title." },
  { input: authorInput, errorId: "author-error", message: "Please enter your name." },
  { input: contentInput, errorId: "content-error", message: "Please write your post." },
];

for (const field of fields) {
  let error = document.getElementById(field.errorId);

  if (!error) {
    error = document.createElement("span");
    error.id = field.errorId;
    field.input.after(error);
  }

  error.setAttribute("aria-live", "polite");
  error.style.display = "block";
  error.style.color = "#b42318";
  field.input.setAttribute("aria-describedby", error.id);
  field.error = error;
}

function savePosts() {
  localStorage.setItem("blogPosts", JSON.stringify(posts));
}

function displayPosts() {
  postsContainer.replaceChildren();

  if (posts.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No posts yet. Write your first post!";
    postsContainer.appendChild(message);
    return;
  }

  for (const post of posts) {
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const author = document.createElement("p");
    const content = document.createElement("p");
    const date = document.createElement("small");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    title.textContent = post.title;
    author.textContent = `By ${post.author}`;
    content.textContent = post.content;
    date.textContent = post.date;

    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.id = post.id;
    editButton.classList.add("edit-button");

    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.id = post.id;
    deleteButton.classList.add("delete-button");

    article.append(title, author, content, date, editButton, deleteButton);
    postsContainer.appendChild(article);
  }
}

function resetPostForm() {
  editingPostId = null;
  postForm.reset();
  formHeading.textContent = "Write a New Post";
  submitButton.textContent = "Publish Post";

  for (const { input, error } of fields) {
    error.textContent = "";
    input.removeAttribute("aria-invalid");
  }
}

postForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let firstInvalidInput = null;

  for (const { input, error, message } of fields) {
    const isEmpty = input.value.trim() === "";
    error.textContent = isEmpty ? message : "";
    input.setAttribute("aria-invalid", String(isEmpty));

    if (isEmpty && firstInvalidInput === null) {
      firstInvalidInput = input;
    }
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
    return;
  }

  const details = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    content: contentInput.value.trim(),
  };

  if (editingPostId === null) {
    posts.unshift({
      ...details,
      id: String(Date.now()),
      date: new Date().toLocaleDateString(),
    });
  } else {
    // Update the selected post and keep its original ID and date.
    const post = posts.find((post) => post.id === editingPostId);
    Object.assign(post, details);
  }

  savePosts();
  displayPosts();
  resetPostForm();
});

postsContainer.addEventListener("click", function (event) {
  const button = event.target.closest(".edit-button, .delete-button");

  if (!button) {
    return;
  }

  const postId = button.dataset.id;

  if (button.classList.contains("edit-button")) {
    const post = posts.find((post) => post.id === postId);

    resetPostForm();
    editingPostId = postId;
    titleInput.value = post.title;
    authorInput.value = post.author;
    contentInput.value = post.content;
    formHeading.textContent = "Edit Post";
    submitButton.textContent = "Save Changes";
    titleInput.focus();
    return;
  }

  posts = posts.filter((post) => post.id !== postId);

  if (editingPostId === postId) {
    resetPostForm();
  }

  savePosts();
  displayPosts();
});

displayPosts();