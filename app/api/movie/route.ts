import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const imdbId = body.movieId;

    if (!imdbId) {
      return NextResponse.json(
        { error: "Movie ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://www.omdbapi.com/?i=${imdbId}&apikey=${process.env.OMDB_API_KEY}`
    );

    const data = await response.json();

    if (data.Response === "False") {
      return NextResponse.json(
        { error: "Movie not found" },
        { status: 404 }
      );
    }

    const fakeReviews = [
  "Amazing movie with brilliant acting!",
  "Loved the story and visuals.",
  "It was okay, a bit slow.",
  "Not bad but could be better."
];

let positiveCount = 0;
let negativeCount = 0;

fakeReviews.forEach((review) => {
  const text = review.toLowerCase();

  if (
    text.includes("amazing") ||
    text.includes("loved") ||
    text.includes("brilliant")
  ) {
    positiveCount++;
  } else {
    negativeCount++;
  }
});

let classification = "Mixed";

if (positiveCount > negativeCount) {
  classification = "Positive";
} else if (negativeCount > positiveCount) {
  classification = "Negative";
}

const sentiment = {
  summary: `Out of ${fakeReviews.length} reviews, ${positiveCount} are positive and ${negativeCount} are negative.`,
  classification,
};

return NextResponse.json({
  movie: data,
  reviews: fakeReviews,
  sentiment: sentiment,
});

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}