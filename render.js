import { comments } from "./comments.js";
import { initLikeButtons, initReplyListeners } from "./listeners.js";

const commentsList = document.querySelector(".comments");

export const renderComments = () => {
  const commentsHtml = comments
    .map((comment, index) => {
      const activeLikeClass = comment.isLiked ? "-active-like" : "";

      return `
        <li class="comment" data-index="${index}">
          <div class="comment-header">
            <div>${comment.name}</div>
            <div>${comment.date}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${comment.text}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button class="like-button ${activeLikeClass}" data-index="${index}"></button>
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  commentsList.innerHTML = commentsHtml;

  initLikeButtons();
  initReplyListeners();
};
