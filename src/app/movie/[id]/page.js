import styles from "@/app/styles/movie.module.css";
import Image from "next/image";
const page = async ({ params }) => {
  console.log("params", params);
  const { id } = await params;
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=5302cd413330594b21b1288488f92e68`;
  const options = {
    method: 'GET',
    // headers: {
    //   'x-rapidapi-key': 'c1f95831e4msh1396725b8207270p17943djsn86231f5c3756',
    //   'x-rapidapi-host': 'netflix54.p.rapidapi.com',
    //   'Content-Type': 'application/json'
    // }
  };

  const res = await fetch(url, options);
  const data = await res.json();
  console.log("res", data)
 // const movie = data[0].details;
  //  const { title, contextualSynopsis, interestingMoment,episodeId } = movie;
  //  const imageUrl =
  //   interestingMoment?._342x192?.webp?.value?.url || "";

  return (<>
    
    <div className={styles.movie_container} style={{marginTop:"20px"}}>
    {/* <h2 className={styles.breadcrumps}>NetFlix \ <span style={{color:"purple"}}>{data.type}</span></h2> */}
    <div>
        <div className={styles.image_container_movie}>
      <Image src={`https://image.tmdb.org/t/p/w500${data.poster_path}`} width={230} height={100} alt={data.title} />
    </div>
    </div>
    
    <p className={styles.name_movie}>{data.title}</p>
    <div className={styles.interesting_moment_movie}>
    <span style={{fontSize:"16px",fontWeight:"bold",color:"purple"}}>{data.tagline}</span>
    <p className={styles.description_movie}>{data?.overview}</p>
    </div>
    </div>
  </>
  )
}

export default page