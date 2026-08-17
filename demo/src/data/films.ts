export type Film = {
  id: string;
  title: string;
  year: number;
  /** Frozen snapshot, one decimal, IMDb-shaped. See the note below. */
  rating: number;
  minutes: number;
  certificate: string;
  genres: string[];
  director: string;
  cast: string[];
  plot: string;
  /**
   * Two hues for the poster. There are no poster images in this demo and that
   * is deliberate: a broken <img> on a projector is a worse failure than no
   * image at all, and a typographic tile survives being shown at 4 metres.
   */
  palette: [string, string];
};

/**
 * A small film catalogue in the shape IMDb returns.
 *
 * Local and frozen on purpose. The point of the demo is that a model can
 * assemble a screen out of components you wrote, not that it can reach an API.
 * A local dataset makes the demo identical on the fourth run as on the first,
 * which is what you want when the fourth run is the one in front of a room.
 *
 * Ratings are a snapshot taken by hand and rounded to one decimal. They drift
 * on the real site. Do not quote them as current on stage.
 */
export const films: Film[] = [
  {
    id: "tt15239678",
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.5,
    minutes: 166,
    certificate: "PG-13",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    plot: "Paul Atreides unites with the Fremen to wage war against the House that destroyed his family.",
    palette: ["#c98a4b", "#5b3a1e"],
  },
  {
    id: "tt2543164",
    title: "Arrival",
    year: 2016,
    rating: 7.9,
    minutes: 116,
    certificate: "PG-13",
    genres: ["Sci-Fi", "Drama", "Mystery"],
    director: "Denis Villeneuve",
    cast: ["Amy Adams", "Jeremy Renner", "Forest Whitaker"],
    plot: "A linguist is recruited to communicate with visitors whose language undoes her sense of time.",
    palette: ["#5f7d8c", "#22333b"],
  },
  {
    id: "tt6751668",
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    minutes: 132,
    certificate: "R",
    genres: ["Thriller", "Drama", "Comedy"],
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
    plot: "A poor family schemes their way into the household of a wealthy one, one job at a time.",
    palette: ["#8a9a5b", "#2f3527"],
  },
  {
    id: "tt0245429",
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    minutes: 125,
    certificate: "PG",
    genres: ["Animation", "Fantasy", "Adventure"],
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    plot: "A sullen girl wanders into a spirit world and has to work to win her parents back.",
    palette: ["#b8574f", "#3d2233"],
  },
  {
    id: "tt1285016",
    title: "The Social Network",
    year: 2010,
    rating: 7.8,
    minutes: 120,
    certificate: "PG-13",
    genres: ["Drama", "Biography"],
    director: "David Fincher",
    cast: ["Jesse Eisenberg", "Andrew Garfield", "Armie Hammer"],
    plot: "A founding story told through the depositions of everyone who ended up suing over it.",
    palette: ["#4a6572", "#1f2a30"],
  },
  {
    id: "tt1392190",
    title: "Mad Max: Fury Road",
    year: 2015,
    rating: 8.1,
    minutes: 120,
    certificate: "R",
    genres: ["Action", "Adventure", "Sci-Fi"],
    director: "George Miller",
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"],
    plot: "A war rig turns around and drives back through everything it just escaped.",
    palette: ["#d2691e", "#4a1f10"],
  },
  {
    id: "tt6710474",
    title: "Everything Everywhere All at Once",
    year: 2022,
    rating: 7.8,
    minutes: 139,
    certificate: "R",
    genres: ["Sci-Fi", "Comedy", "Action"],
    director: "Daniel Kwan, Daniel Scheinert",
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Stephanie Hsu"],
    plot: "A laundromat audit becomes a tour of every life its owner did not live.",
    palette: ["#c65f9c", "#2c1b3d"],
  },
  {
    id: "tt2582802",
    title: "Whiplash",
    year: 2014,
    rating: 8.5,
    minutes: 106,
    certificate: "R",
    genres: ["Drama", "Music"],
    director: "Damien Chazelle",
    cast: ["Miles Teller", "J.K. Simmons", "Melissa Benoist"],
    plot: "A drummer and a conductor find out how far each is willing to take it.",
    palette: ["#c9a227", "#241c0d"],
  },
  {
    id: "tt1856101",
    title: "Blade Runner 2049",
    year: 2017,
    rating: 8.0,
    minutes: 164,
    certificate: "R",
    genres: ["Sci-Fi", "Drama", "Mystery"],
    director: "Denis Villeneuve",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
    plot: "A blade runner turns up a secret buried long enough to be worth killing over.",
    palette: ["#d98c46", "#2a1f2d"],
  },
  {
    id: "tt5052448",
    title: "Get Out",
    year: 2017,
    rating: 7.8,
    minutes: 104,
    certificate: "R",
    genres: ["Horror", "Thriller", "Mystery"],
    director: "Jordan Peele",
    cast: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"],
    plot: "A weekend with the parents goes wrong in a way that was arranged in advance.",
    palette: ["#3f7d6e", "#141f1c"],
  },
  {
    id: "tt4633694",
    title: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    rating: 8.4,
    minutes: 117,
    certificate: "PG",
    genres: ["Animation", "Action", "Adventure"],
    director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    cast: ["Shameik Moore", "Jake Johnson", "Hailee Steinfeld"],
    plot: "A teenager meets the other people who have had his exact accident.",
    palette: ["#e0447d", "#211448"],
  },
  {
    id: "tt8613070",
    title: "Portrait of a Lady on Fire",
    year: 2019,
    rating: 8.1,
    minutes: 122,
    certificate: "R",
    genres: ["Drama", "Romance", "History"],
    director: "Céline Sciamma",
    cast: ["Noémie Merlant", "Adèle Haenel", "Luàna Bajrami"],
    plot: "A painter is hired to study a woman in secret and produce a wedding portrait from memory.",
    palette: ["#3f6f6f", "#20272f"],
  },
  {
    id: "tt3409392",
    title: "Timbuktu",
    year: 2014,
    rating: 7.1,
    minutes: 96,
    certificate: "PG-13",
    genres: ["Drama", "War"],
    director: "Abderrahmane Sissako",
    cast: ["Ibrahim Ahmed", "Abel Jafri", "Toulou Kiki"],
    plot: "A cattle herder outside Timbuktu keeps his family apart from the occupation, until he cannot.",
    palette: ["#c8a06a", "#4b3a22"],
  },
  {
    id: "tt8776494",
    title: "Atlantics",
    year: 2019,
    rating: 6.3,
    minutes: 106,
    certificate: "TV-MA",
    genres: ["Drama", "Romance", "Mystery"],
    director: "Mati Diop",
    cast: ["Mama Sané", "Amadou Mbow", "Ibrahima Traoré"],
    plot: "In Dakar, the young men leave by sea and something of them comes back.",
    palette: ["#4a6fa5", "#141d2e"],
  },
  {
    id: "tt2278388",
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    minutes: 99,
    certificate: "R",
    genres: ["Comedy", "Adventure", "Crime"],
    director: "Wes Anderson",
    cast: ["Ralph Fiennes", "Tony Revolori", "F. Murray Abraham"],
    plot: "A concierge and a lobby boy inherit a painting and the trouble attached to it.",
    palette: ["#e59aae", "#5c2c3e"],
  },
  {
    id: "tt4975722",
    title: "Moonlight",
    year: 2016,
    rating: 7.4,
    minutes: 111,
    certificate: "R",
    genres: ["Drama"],
    director: "Barry Jenkins",
    cast: ["Trevante Rhodes", "Mahershala Ali", "Naomie Harris"],
    plot: "Three chapters of one life in Miami, each with a different name for the same person.",
    palette: ["#3d63b0", "#141a33"],
  },
  {
    id: "tt0816692",
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    minutes: 169,
    certificate: "PG-13",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    plot: "A pilot leaves a failing Earth to find somewhere else, and loses the years to do it.",
    palette: ["#7f8fa6", "#181c26"],
  },
  {
    id: "tt5311514",
    title: "Your Name",
    year: 2016,
    rating: 8.4,
    minutes: 106,
    certificate: "PG",
    genres: ["Animation", "Romance", "Fantasy"],
    director: "Makoto Shinkai",
    cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi", "Ryo Narita"],
    plot: "Two strangers keep waking up in each other's lives and start leaving notes.",
    palette: ["#5aa0d6", "#25305c"],
  },
  {
    id: "tt5363618",
    title: "Sound of Metal",
    year: 2019,
    rating: 7.7,
    minutes: 120,
    certificate: "R",
    genres: ["Drama", "Music"],
    director: "Darius Marder",
    cast: ["Riz Ahmed", "Olivia Cooke", "Paul Raci"],
    plot: "A drummer loses his hearing and has to decide whether that is a problem to be fixed.",
    palette: ["#b06a3b", "#25201d"],
  },
  {
    id: "tt10954984",
    title: "Nope",
    year: 2022,
    rating: 6.8,
    minutes: 130,
    certificate: "R",
    genres: ["Horror", "Sci-Fi", "Mystery"],
    director: "Jordan Peele",
    cast: ["Daniel Kaluuya", "Keke Palmer", "Steven Yeun"],
    plot: "Two ranch siblings try to film the thing in the cloud that never moves.",
    palette: ["#7b8fa1", "#191d24"],
  },
];

const byId = new Map(films.map((film) => [film.id, film]));

export function filmById(id: string): Film | undefined {
  return byId.get(id);
}

export const GENRES: string[] = [
  ...new Set(films.flatMap((film) => film.genres)),
].sort();

/**
 * Substring search over the fields a person would actually type: title,
 * director, cast, genre. Ranked so an exact title beats a cast credit, because
 * "Peele" should surface his films and "Nope" should surface Nope first.
 */
export function searchFilms(options: {
  query?: string;
  genre?: string;
  minRating?: number;
  limit?: number;
}): Film[] {
  const query = options.query?.trim().toLowerCase() ?? "";
  const genre = options.genre?.trim().toLowerCase();
  const minRating = options.minRating ?? 0;
  const limit = options.limit ?? 6;

  const scored = films
    .filter((film) => film.rating >= minRating)
    .filter(
      (film) =>
        !genre || film.genres.some((g) => g.toLowerCase() === genre),
    )
    .map((film) => ({ film, score: score(film, query) }))
    .filter(({ score }) => score > 0);

  scored.sort((a, b) => b.score - a.score || b.film.rating - a.film.rating);
  return scored.slice(0, limit).map(({ film }) => film);
}

function score(film: Film, query: string): number {
  // No query means browse: everything is equally eligible and rating decides.
  if (!query) return 1;

  const title = film.title.toLowerCase();
  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (film.director.toLowerCase().includes(query)) return 40;
  if (film.genres.some((g) => g.toLowerCase().includes(query))) return 30;
  if (film.cast.some((c) => c.toLowerCase().includes(query))) return 20;
  if (film.plot.toLowerCase().includes(query)) return 10;
  return 0;
}
