import Link from 'next/link'
import styles from "@/app/styles/common.module.css";
export default function NotFound() {
  return (
    <div style={{textAlign:"center",justifyContent:"center",display:"flex",flexDirection:"column",alignItems:"center",height:"100%",marginTop:"200px"}}>
      <h1 style={{fontSize:"60px"}}>404</h1>
      <h2 style={{fontSize:"20px"}}>Not Found</h2>
      <p>Could not find requested resource</p>
      <button className={styles.explore_btn}> 
      <Link href="/">Return Home</Link>
      </button>
    </div>
  )
}