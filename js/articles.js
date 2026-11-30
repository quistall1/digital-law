document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("articles-container");
  const errorMessage = document.getElementById("articles-error");
  if (!container) return;

  try {
    const response = await fetch("data/articles.json");
    if (!response.ok) throw new Error("Не удалось получить JSON");
    const articles = await response.json();

    container.innerHTML = "";
    articles.forEach(function (article, index) {
      const card = document.createElement("article");
      card.className = "article-card";

      const meta = document.createElement("div");
      meta.className = "article-meta";

      const category = document.createElement("span");
      category.textContent = article.category;

      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");

      meta.append(category, number);

      const heading = document.createElement("h3");
      heading.textContent = article.title;

      const summary = document.createElement("p");
      summary.textContent = article.summary;

      const link = document.createElement("a");
      link.className = "card-link";
      link.href = article.link;
      link.textContent = "Подробнее →";

      card.append(meta, heading, summary, link);
      container.append(card);
    });
  } catch (error) {
    container.innerHTML = "";
    if (errorMessage) errorMessage.hidden = false;
    console.error("Ошибка загрузки статей:", error);
  }
});
