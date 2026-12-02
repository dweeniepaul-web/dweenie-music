const supabaseUrl = "https://zgcfyyzlyeewnyizvvub.supabase.co";
const supabasePublishableKey = "sb_publishable_5LWu17oBGpTohcuvYBErDQ_s4fvgakO";

const reviewForm = document.querySelector("#review-form");
const reviewStatus = document.querySelector("#review-status");
const reviewList = document.querySelector("#review-list");
const reviewsEmpty = document.querySelector("#reviews-empty");

if (!reviewForm || !reviewStatus || !reviewList || !reviewsEmpty) {
  throw new Error("The review form is missing required page elements.");
}

const submitButton = reviewForm.querySelector('button[type="submit"]');
const serviceConfigured = Boolean(supabaseUrl.trim() && supabasePublishableKey.trim());
const reviewsEndpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/reviews`;

function setReviewStatus(message, isError = false) {
  reviewStatus.textContent = message;
  reviewStatus.classList.toggle("is-error", isError);
}

function createReviewCard(review) {
  const listItem = document.createElement("li");
  const card = document.createElement("article");
  card.className = "review-card";

  const header = document.createElement("div");
  header.className = "review-card-header";

  const name = document.createElement("h3");
  name.textContent = review.name;

  const rating = Number(review.rating);
  const stars = document.createElement("span");
  stars.className = "review-card-rating";
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", `${rating} out of 5 stars`);
  stars.textContent = `${"★".repeat(rating)}${"☆".repeat(5 - rating)}`;

  const date = new Date(review.created_at);
  const time = document.createElement("time");
  time.dateTime = date.toISOString();
  time.textContent = date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const text = document.createElement("p");
  text.className = "review-card-text";
  text.textContent = review.review;

  header.append(name, stars, time);
  card.append(header, text);
  listItem.append(card);
  return listItem;
}

function requestHeaders(includeContentType = false) {
  const headers = {
    apikey: supabasePublishableKey,
    Authorization: `Bearer ${supabasePublishableKey}`,
  };

  if (includeContentType) {
    headers["Content-Type"] = "application/json";
    headers.Prefer = "return=representation";
  }

  return headers;
}

async function loadReviews() {
  const response = await fetch(
    `${reviewsEndpoint}?select=id,name,rating,review,created_at&order=created_at.desc&limit=50`,
    { headers: requestHeaders() },
  );

  if (!response.ok) {
    throw new Error(`Review service returned ${response.status}: ${await response.text()}`);
  }

  const reviews = await response.json();
  if (!Array.isArray(reviews)) {
    throw new Error("Review service returned an unexpected response.");
  }

  reviewList.replaceChildren(...reviews.map(createReviewCard));
  reviewsEmpty.hidden = reviews.length > 0;
  if (reviews.length === 0) {
    reviewsEmpty.textContent = "No reviews yet. Be the first to share your thoughts.";
  }
}

if (!serviceConfigured) {
  setReviewStatus("Reviews are paused until a valid Supabase public key and reviews table are connected.");
  submitButton.disabled = true;
} else {
  submitButton.disabled = true;
  setReviewStatus("Loading visitor reviews...");
  loadReviews()
    .then(() => {
      submitButton.disabled = false;
      setReviewStatus("Share your thoughts with Dweenie and other visitors.");
    })
    .catch((error) => {
      console.error("Unable to load public reviews.", error);
      setReviewStatus("Could not connect to the reviews table. Check the project key and database setup.", true);
      reviewsEmpty.textContent = "Reviews are temporarily unavailable.";
      submitButton.disabled = true;
    });
}

reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!serviceConfigured) {
    return;
  }

  const formData = new FormData(reviewForm);
  const review = {
    name: String(formData.get("name") || "").trim(),
    rating: Number(formData.get("rating")),
    review: String(formData.get("review") || "").trim(),
  };

  if (
    review.name.length < 1 ||
    review.name.length > 60 ||
    !Number.isInteger(review.rating) ||
    review.rating < 1 ||
    review.rating > 5 ||
    review.review.length < 1 ||
    review.review.length > 1000
  ) {
    setReviewStatus("Add your name, choose a rating, and write a review of up to 1,000 characters.", true);
    return;
  }

  submitButton.disabled = true;
  setReviewStatus("Posting your review...");

  try {
    const response = await fetch(reviewsEndpoint, {
      method: "POST",
      headers: requestHeaders(true),
      body: JSON.stringify(review),
    });

    if (!response.ok) {
      throw new Error(`Review service returned ${response.status}: ${await response.text()}`);
    }

    const createdReviews = await response.json();
    if (!Array.isArray(createdReviews) || createdReviews.length !== 1) {
      throw new Error("Review service did not confirm the submitted review.");
    }

    reviewList.prepend(createReviewCard(createdReviews[0]));
    reviewsEmpty.hidden = true;
    reviewForm.reset();
    setReviewStatus("Thanks! Your review is now visible to everyone.");
  } catch (error) {
    console.error("Unable to submit public review.", error);
    setReviewStatus("Your review could not be posted. Please try again later.", true);
  } finally {
    submitButton.disabled = false;
  }
});
