// DevShelf client-side enhancements

// 1. Delete confirmation prompts
document.querySelectorAll("form[data-confirm]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    const message = form.getAttribute("data-confirm") || "Are you sure?";
    if (!window.confirm(message)) {
      event.preventDefault();
    }
  });
});

// 2. Dismissible flash alerts
document.querySelectorAll(".alert-close").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest(".alert")?.remove());
});
document.querySelectorAll(".alert[data-auto-dismiss]").forEach((alert) => {
  setTimeout(() => alert.remove(), 4500);
});

// 3. Graceful fallback when Open Library returns no cover image
document.querySelectorAll("img[data-fallback-title]").forEach((img) => {
  img.addEventListener("error", () => {
    const title = img.getAttribute("data-fallback-title") || "Book";
    const fallback = document.createElement("div");
    fallback.className = img.classList.contains("book-cover-lg")
      ? "cover-fallback cover-fallback-lg"
      : "cover-fallback";
    const span = document.createElement("span");
    span.textContent = title.length > 28 ? `${title.slice(0, 28)}...` : title;
    fallback.appendChild(span);
    img.replaceWith(fallback);
  });
});

// 4. Open Library quick search auto-fill on Add Book page
const lookupBtn = document.getElementById("lookup-btn");
const lookupInput = document.getElementById("lookup-input");
const lookupResults = document.getElementById("lookup-results");

async function runLookup() {
  if (!lookupInput || !lookupResults) return;
  const query = lookupInput.value.trim();
  if (query.length < 2) {
    lookupResults.innerHTML = '<p class="muted">Enter at least 2 characters to search.</p>';
    return;
  }

  lookupResults.innerHTML = '<p class="muted">Searching Open Library...</p>';
  try {
    const res = await fetch(`/api/lookup?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    const results = data.results || [];

    if (!results.length) {
      lookupResults.innerHTML = '<p class="muted">No matching books found.</p>';
      return;
    }

    lookupResults.innerHTML = "";
    results.forEach((item) => {
      const row = document.createElement("div");
      row.className = "lookup-item";

      const info = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = item.title;
      info.appendChild(strong);
      const meta = document.createElement("span");
      meta.className = "muted";
      meta.textContent = ` — ${item.author || "Unknown"}${item.year ? ` (${item.year})` : ""}`;
      info.appendChild(meta);

      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.className = "btn btn-primary btn-sm";
      useBtn.textContent = "Use";
      useBtn.addEventListener("click", () => {
        document.getElementById("title").value = item.title;
        document.getElementById("author").value = item.author;
        document.getElementById("isbn").value = item.isbn || "";
        lookupResults.innerHTML = '<p class="muted">Book details filled in below.</p>';
      });

      row.appendChild(info);
      row.appendChild(useBtn);
      lookupResults.appendChild(row);
    });
  } catch {
    lookupResults.innerHTML = '<p class="muted">Unable to search Open Library right now.</p>';
  }
}

lookupBtn?.addEventListener("click", runLookup);
lookupInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    runLookup();
  }
});
