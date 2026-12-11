import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../utils/nowMoviesSlice";

const useMovieTrailer = (movieId)=>{

    const dispatch = useDispatch();

    useEffect(()=>{
        const getMovieVideo = async ()=>{
            try {
                dispatch(addTrailerVideo(null));
                const data = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, API_OPTIONS);
                if (!data.ok) throw new Error("TMDB error " + data.status);
                const jsonData = await data.json();

                const videos = (jsonData.results || []).filter(
                    video => video.site === "YouTube" && video.key
                );
                const videoToPlay =
                    videos.find(video => video.type === "Trailer") ||
                    videos.find(video => video.type === "Teaser") ||
                    videos[0] ||
                    null;
                dispatch(addTrailerVideo(videoToPlay));
            } catch (error) {
                console.error("Trailer failed:", error);
            }
        };

        getMovieVideo();
    }, [movieId, dispatch]);
}

export default useMovieTrailer