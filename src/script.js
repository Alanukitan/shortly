const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const shortenBtn = document.getElementById("shorten-btn");
const linkContainer = document.getElementById("shortened-link-container");
const input = document.getElementById("input");
const update = document.getElementById("update");

const apiUrl = "https://tinyurl.com/api-create.php";

const linksSection = linkContainer.parentElement;

let isFirstLink = true;

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("hidden");
});

shortenBtn.addEventListener("click", async function () {
  const url = input.value.trim();

  if (!url) {
    update.innerHTML = `Please add a link...`;
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    update.innerHTML = `Please enter a valid URL starting with http:// or https://`;
    return;
  }

  try {
    update.innerHTML = `Shortening...`;

    const response = await fetch(`${apiUrl}?url=${encodeURIComponent(url)}`);

    if (response.ok) {
      const shortenedUrl = await response.text();

      if (isFirstLink) {
        const originalDiv = linkContainer.querySelector("#original");
        const shortenDiv = linkContainer.querySelector(
          "#shorten .text-green-700"
        );
        const copyBtn = linkContainer.querySelector("#copy");

        originalDiv.textContent = url;
        shortenDiv.textContent = shortenedUrl;

        
        shortenDiv.onclick = () => window.open(shortenedUrl, "_blank");
        shortenDiv.style.cursor = "pointer";
        shortenDiv.classList.add("hover:underline");

        
        copyBtn.addEventListener("click", function () {
          navigator.clipboard
            .writeText(shortenedUrl)
            .then(() => {
              copyBtn.textContent = "Copied!";
              setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
            })
            .catch((err) => {
              console.error("Copy failed:", err);
              update.innerHTML = `<span style="color: red;">Failed to copy</span>`;
            });
        });

        
        linkContainer.classList.remove("hidden");
        linkContainer.classList.add("mb-4");

        isFirstLink = false;
      } else {
        
        const newLinkContainer = linkContainer.cloneNode(true);

        
        const originalDiv = newLinkContainer.querySelector("#original");
        const shortenDiv = newLinkContainer.querySelector(
          "#shorten .text-green-700"
        );
        const copyBtn = newLinkContainer.querySelector("#copy");

      
        newLinkContainer.removeAttribute("id");
        originalDiv.removeAttribute("id");
        shortenDiv.parentElement.removeAttribute("id");
        copyBtn.removeAttribute("id");

       
        originalDiv.textContent = url;
        shortenDiv.textContent = shortenedUrl;

        
        shortenDiv.onclick = () => window.open(shortenedUrl, "_blank");
        shortenDiv.style.cursor = "pointer";
        shortenDiv.classList.add("hover:underline");

        
        copyBtn.addEventListener("click", function () {
          navigator.clipboard
            .writeText(shortenedUrl)
            .then(() => {
              copyBtn.textContent = "Copied!";
              setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
            })
            .catch((err) => {
              console.error("Copy failed:", err);
              update.innerHTML = `<span style="color: red;">Failed to copy</span>`;
            });
        });

        
        newLinkContainer.classList.add("mb-4");

        
        linksSection.appendChild(newLinkContainer);
      }

      input.value = "";
      update.innerHTML = `<span style="color: green;">✓ URL shortened!</span>`;
    } else {
      throw new Error("API request failed");
    }
  } catch (error) {
    console.error("Error shortening URL:", error);
    update.innerHTML = `<span style="color: red;">Failed to shorten URL. Please try again.</span>`;
  }
});
