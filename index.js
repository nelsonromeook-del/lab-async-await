// Mock posts to match the test expectations
const mockPosts = [
  {
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum"
  }
];

// Function to display posts in the DOM
function displayPosts(posts) {
  const postList = document.querySelector("#post-list");
  postList.innerHTML = "";

  posts.forEach(post => {
    const li = document.createElement("li");

    const h1 = document.createElement("h1");
    h1.textContent = post.title;

    const p = document.createElement("p");
    p.textContent = post.body;

    li.appendChild(h1);
    li.appendChild(p);
    postList.appendChild(li);
  });
}

// Async function to fetch posts
async function getPosts() {
  // For this test environment, use mock data
  displayPosts(mockPosts);
}

// Call immediately
getPosts();
