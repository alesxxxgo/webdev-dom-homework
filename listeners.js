import { comments } from "./comments.js";
import { renderComments } from "./render.js";
import { sanitizeHtml } from "./sanitize.js";

const nameInput = document.querySelector(".add-form-name");
const textInput = document.querySelector(".add-form-text");
const addButton = document.querySelector(".add-form-button");

const getFormattedDate = () => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = String(now.getFullYear()).slice(-2);
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${day}.${month}.${year} ${hours}:${minutes}`;
};

export const initLikeButtons = () => {
  const likeButtons = document.querySelectorAll(".like-button");

  for (const likeButton of likeButtons) {
    likeButton.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = likeButton.dataset.index;

      if (comments[index].isLiked) {
        comments[index].likes -= 1;
        comments[index].isLiked = false;
      } else {
        comments[index].likes += 1;
        comments[index].isLiked = true;
      }

      renderComments();
    });
  }
};

export const initReplyListeners = () => {
  const commentElements = document.querySelectorAll(".comment");

  for (const commentElement of commentElements) {
    commentElement.addEventListener("click", () => {
      const index = commentElement.dataset.index;
      const comment = comments[index];

      textInput.value = `> ${comment.text}\n\n${comment.name}, `;
      textInput.focus();
    });
  }
};

export const initFormListeners = () => {
  nameInput.addEventListener("input", () => {
    nameInput.style.backgroundColor = "";
  });

  textInput.addEventListener("input", () => {
    textInput.style.backgroundColor = "";
  });

  addButton.addEventListener("click", () => {
    let hasError = false;

    if (nameInput.value.trim() === "") {
      nameInput.style.backgroundColor = "#ffcccc";
      hasError = true;
    }

    if (textInput.value.trim() === "") {
      textInput.style.backgroundColor = "#ffcccc";
      hasError = true;
    }

    if (hasError) return;

    comments.push({
      name: sanitizeHtml(nameInput.value),
      date: getFormattedDate(),
      text: sanitizeHtml(textInput.value),
      likes: 0,
      isLiked: false,
    });

    renderComments();

    nameInput.value = "";
    textInput.value = "";
  });
};
