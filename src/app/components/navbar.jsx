import React from 'react'
import styles from "@/app/styles/navbar.module.css"
import Link from 'next/link'
const navbar = () => {
  return (
   <div className={styles.navbar_links}>
            <Link href="/" className={styles.links}>
                Home
            </Link>
            <Link href="/about" className={styles.links}>
                About
            </Link>
            <Link href="/contact" className={styles.links}>
                Contact
            </Link>
             <Link href="/movie" className={styles.links}>
                Movie
            </Link>
        </div>  
  )
}

export default navbar