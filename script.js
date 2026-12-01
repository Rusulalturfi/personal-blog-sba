const postForm = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const authorInput = document.getElementById("post-author");
const contentInput = document.getElementById("post-content");
const postsContainer = document.getElementById("posts-container");

let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];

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
    const deleteButton = document.createElement("button");

    title.textContent = post.title;
    author.textContent = `By ${post.author}`;
    content.textContent = post.content;
    date.textContent = post.date;
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.dataset.id = post.id;
    deleteButton.classList.add("delete-button");

    article.append(title, author, content, date, deleteButton);
    postsContainer.appendChild(article);
  }
}

postForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newPost = {
    id: String(Date.now()),
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    content: contentInput.value.trim(),
    date: new Date().toLocaleDateString(),
  };

  if (!newPost.title || !newPost.author || !newPost.content) {
    return;
  }

  posts.unshift(newPost);
  savePosts();
  displayPosts();
  postForm.reset();
});

postsContainer.addEventListener("click", function (event) {
  if (!event.target.classList.contains("delete-button")) {
    return;
  }

  const postId = event.target.dataset.id;
  posts = posts.filter((post) => post.id !== postId);

  savePosts();
  displayPosts();
});

displayPosts();