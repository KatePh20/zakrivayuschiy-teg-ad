/* Открытие модального окна «Сохранить на память».
   В свежих браузерах окно открывается атрибутами commandfor/command без скрипта.
   Этот код нужен как запасной вариант для браузеров, где command ещё не поддерживается. */

const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

if (!('command' in HTMLButtonElement.prototype)) {
  saveButton.addEventListener('click', () => saveDialog.showModal());
}
