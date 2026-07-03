import React from 'react'
import styles from '@/app/styles/navbar.module.css'
import Image from 'next/image'
import Link from 'next/link'
import Nav from './navbar'
const header = () => {
  return (
    <div className={styles.head}>
        <div>
          <Link href="/" className={styles.links}>
            <Image src="/ME_logo2.png" alt="logo" width={200} height={200}/>
          </Link>
        </div>
        <Nav/>
    </div>
  )
}

export default header