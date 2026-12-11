import { useSelector } from "react-redux"
import VideoTitle from "./VideoTitle";
import VideoBg from "./VideoBg";


const MainContainer = () => {

    const movies = useSelector((store=> store.movies?.nowPlayingMovies));

    if (!movies?.length) return null;
 
    const mainMovie = movies[0];
    // console.log(mainMovie);

    const {original_title, overview, id, backdrop_path } = mainMovie;

  return (
    <div className="relative isolate min-h-[min(86vh,58rem)] overflow-hidden bg-zinc-950">
        <VideoTitle title={original_title} overview={overview} movieId={id}/>
        <VideoBg movieId={id} backdropPath={backdrop_path}/>

    </div>
  )
}

export default MainContainer
