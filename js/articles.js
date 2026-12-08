document.addEventListener("DOMContentLoaded", async function () {
  try {
    const response = await fetch("data/articles.json");
    if (!response.ok) {
      throw new Error("Не удалось загрузить файл со статьями");
    }

    const articles = await response.json();

    articles.forEach(function (article) {
      const section = article.section === 1 ? "section-1-articles" : "section-2-articles";
      const container = document.getElementById(section);

      if (!container) return;

      const card = document.createElement("article");
      card.className = "article-card";

      const category = document.createElement("p");
      category.className = "article-meta";
      category.textContent = article.category;

      const title = document.createElement("h3");
      title.textContent = article.title;

      const description = document.createElement("p");
      description.textContent = article.summary;

      const link = document.createElement("a");
      link.href = article.link;
      link.textContent = "Подробнее";

      card.append(category, title, description, link);
      container.append(card);
    });
  } catch (error) {
    console.error("Ошибка загрузки статей:", error);
    const firstSection = document.getElementById("section-1-articles");
    if (firstSection) {
      firstSection.textContent = "Не удалось загрузить материалы. Попробуйте обновить страницу.";
    }
  }
});
