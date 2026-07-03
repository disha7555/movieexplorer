import React from 'react'
import styles from '@/app/styles/common.module.css'
import Link from 'next/link'
import {Inter_Tight } from "next/font/google";
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});
const commonSection = (props) => {
 //   console.log(props)
  return (
    <div className={styles.common_section} style={{
        backgroundImage: `url(${props.imageUrl})`
      }}>
      <div className={styles.common_content}>
      <h1 className={styles.heading}>{props.heading}</h1>
      <h2 className={styles.subtitle}>{props.subtitle}</h2>
      <Link href="/movie" className={styles.explore_btn}>
        <button className={interTight.className}>Explore Movies</button>
      </Link>
      </div>
       <div className={styles['custom-shape-divider-bottom-1681647578']}>
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120"
                     preserveAspectRatio="none">
                    <path
                        d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
                        className={styles["shape-fill"]}></path>
                </svg>
            </div>
    </div>
  )
}

export default commonSection