/******/ (() => { // webpackBootstrap
/*!*****************************************!*\
  !*** ./blocks/latest-posts/frontend.js ***!
  \*****************************************/
/**
 * Latest Posts REST API Pagination
 */

function initializePagination(block) {
  const pagination = block.querySelector(".latest-posts-pagination");
  if (!pagination) {
    return;
  }
  pagination.addEventListener("click", async event => {
    const button = event.target.closest(".latest-posts-pagination__button");
    if (!button) {
      return;
    }
    const page = Number(button.dataset.page);
    if (!page || block.classList.contains("is-loading")) {
      return;
    }
    block.classList.add("is-loading");
    block.setAttribute("aria-busy", "true");
    const grid = block.querySelector(".latest-posts-grid");
    if (grid) {
      grid.style.minHeight = `${grid.offsetHeight}px`;
    }
    try {
      const postType = block.dataset.postType || "post";
      const taxonomy = block.dataset.taxonomy || "";
      const category = block.dataset.category || 0;
      const orderby = block.dataset.orderby || "date";
      const order = block.dataset.order || "desc";
      const restUrl = block.dataset.restUrl;
      if (!restUrl) {
        throw new Error("Latest Posts REST API URL is missing.");
      }
      const url = new URL(restUrl);
      url.searchParams.set("page", page);
      url.searchParams.set("post_type", postType);
      url.searchParams.set("taxonomy", taxonomy);
      url.searchParams.set("category", category);
      url.searchParams.set("orderby", orderby);
      url.searchParams.set("order", order);
      const response = await fetch(url);
      if (!response.ok) {
        console.error("Latest Posts REST API response:", response.status, response.statusText, await response.text());
        throw new Error("Failed to load posts.");
      }
      const data = await response.json();
      const grid = block.querySelector(".latest-posts-grid");
      if (grid) {
        grid.innerHTML = data.html;

        /*
         * Allow the browser to calculate the new
         * content height before removing the temporary
         * minimum height.
         */
        requestAnimationFrame(() => {
          grid.style.minHeight = "";
        });
      }
      updatePagination(block, data.currentPage, data.totalPages);
    } catch (error) {
      console.error("Latest Posts REST API error:", error);
      const grid = block.querySelector(".latest-posts-grid");
      if (grid) {
        grid.innerHTML = `
			<p class="latest-posts-error">
				Unable to load posts. Please try again.
			</p>
		`;
      }
    } finally {
      block.classList.remove("is-loading");
      block.setAttribute("aria-busy", "false");
    }
  });
}

/**
 * Rebuild pagination buttons.
 */
function updatePagination(block, currentPage, totalPages) {
  const pagination = block.querySelector(".latest-posts-pagination");
  if (!pagination) {
    return;
  }
  let html = "";
  for (let page = 1; page <= totalPages; page++) {
    html += `
			<button
				type="button"
				class="latest-posts-pagination__button"
				data-page="${page}"
				${page === currentPage ? 'aria-current="page"' : ""}
			>
				${page}
			</button>
		`;
  }
  pagination.innerHTML = html;
}

/**
 * Initialize blocks.
 */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".latest-posts-block").forEach(block => {
    initializePagination(block);
  });
});
/******/ })()
;
//# sourceMappingURL=frontend.js.map