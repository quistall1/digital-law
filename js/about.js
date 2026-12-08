document.addEventListener("DOMContentLoaded", async function () {
  try {
    const response = await fetch("data/profile.json");
    if (!response.ok) throw new Error("Не удалось получить данные профиля");
    const profile = await response.json();

    function setText(id, value) {
      const element = document.getElementById(id);
      if (element && value) element.textContent = value;
    }

    function setLink(id, url, label) {
      const element = document.getElementById(id);
      if (!element || !url) return;
      element.href = url;
      if (label) element.textContent = label;
    }

    function setAvatar(id, initials, photo) {
      const element = document.getElementById(id);
      if (!element) return;
      if (photo) {
        const image = document.createElement("img");
        image.src = photo;
        image.alt = "Фотография";
        image.className = "avatar-image";
        image.onerror = function () {
          element.textContent = initials;
          element.classList.remove("has-photo");
        };
        element.textContent = "";
        element.classList.add("has-photo");
        element.append(image);
      } else {
        element.textContent = initials;
      }
    }

    const student = profile.student;
    setText("student-name", student.name);
    setText("student-course", student.course);
    setText("student-group", "Группа " + student.group);
    setText("student-university", student.university);
    setLink("student-email", "mailto:" + student.email, student.email);
    setLink("work-one", student.workOne, "Контрольная работа № 1");
    setLink("work-two", student.workTwo, "Контрольная работа № 2");
    setAvatar("student-avatar", student.initials, student.photo);

    const program = profile.program;
    setText("program-name", program.name);
    setText("program-description", program.description);
    setLink("program-link", program.url, "Официальная страница образовательной программы →");

    const leader = profile.leader;
    setText("leader-name", leader.name);
    setLink("leader-email", "mailto:" + leader.email, leader.email);
    setLink("leader-page", leader.page, "Страница на сайте ВШЭ ↗");
    setAvatar("leader-avatar", leader.initials, leader.photo);

    const manager = profile.manager;
    setText("manager-name", manager.name);
    setLink("manager-email", "mailto:" + manager.email, manager.email);
    setLink("manager-page", manager.page, "Страница на сайте ВШЭ ↗");
    setAvatar("manager-avatar", manager.initials, manager.photo);
  } catch (error) {
    console.error("Ошибка загрузки профиля:", error);
  }
});
