document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("feedback-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      return;
    }
    if (status) {
      status.textContent = "Форма заполнена. Выполняется отправка данных на удалённый сервер…";
    }
  });
});
