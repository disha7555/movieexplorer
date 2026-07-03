import React from 'react'
import MovieCard from '@/app/components/MovieCard';
import styles from "@/app/styles/movie.module.css";
import FallbackData from "@/app/data/fallbackMovies.json";
const page = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  // const url = process.env.TMDB_KEY;
//   const url =
// `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API}`;
//   const options = {
//     method: 'GET',
//     // headers: {
//     //   'x-rapidapi-key': 'c1f95831e4msh1396725b8207270p17943djsn86231f5c3756',
//     //   'x-rapidapi-host': 'netflix54.p.rapidapi.com',
//     //   'Content-Type': 'application/json'
//     // }
//   };
//   const res = await fetch(url, {
//     ...options,
//    // cache: "no-store",
//   });
//   const data = await res.json();
//   console.log("Data:", data);
  // const movieData = [...data[0].episodes,...data[1].episodes];
  //console.log("movieData",movieData);
  let data;
  const url =
`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API}`;
  const options = {
    method: 'GET',
    // headers: {
    //   'x-rapidapi-key': 'c1f95831e4msh1396725b8207270p17943djsn86231f5c3756',
    //   'x-rapidapi-host': 'netflix54.p.rapidapi.com',
    //   'Content-Type': 'application/json'
    // }
  };
   try {


  const res = await fetch(
  `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API}`,
  { method: 'GET' }
);

  // if (!res.ok) {
  //   throw new Error("TMDB API returned an error");
  // }

  data = await res.json();
} catch (error) {
  console.error("API fetch failed, using fallback data:", error);
  data = FallbackData;
}
  return (
    <>
      <h1 className={styles.heading}>Series & Movies</h1>
      <section className={styles.container}>
        {
          data?.results?.map((movie) => {
            return (
              <MovieCard key={movie.id} {...movie} />
            )
          })
        }
      </section>
    </>
  )
}

export default page