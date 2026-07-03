import React from 'react'
import Image from 'next/image'
import styles from '@/app/styles/movie.module.css'
import Link from 'next/link'
import {Inter_Tight } from "next/font/google";
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});
const MovieCard = (movie) => {
    console.log(movie)
    // const { interestingMoment,summary,jawSummary } = movie;
  //  const imageUrl =
  //   interestingMoment?._342x192?.webp?.value?.url || "";

  return (
   <div className={styles.cards}>
    <div className={styles.image_container}>
    <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} width={300} height={300} alt={movie.title}/>
   </div>
    <h2 className={styles.name}>{movie.title}</h2>
    <p className={styles.description}>{movie.overview.substring(0,140)}...</p>
    <div className={styles.interesting_moment}>
     <Link href= {`/movie/${movie.id}`} className={styles.read_btn}>
        <button className={interTight.className}>Read more</button>
    </Link>
    </div>
   </div>
  )
}

export default MovieCard