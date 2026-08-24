import axios from 'axios';

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY

export async function fetchPhotos(query,page=1,per_page=20){
  const res_photos = await axios.get("https://api.unsplash.com/search/photos/",{
      params: { query, page, per_page, client_id: UNSPLASH_KEY },
      headers: { Authorization: `CLIENT_ID ${UNSPLASH_KEY}` }
    });
  return res_photos.data;
}

export async function fetchVideos(query,per_page=20){
  const res_videos = await axios.get("https://api.pexels.com/v1/videos/search", {
    params: { query,per_page, client_id: PEXELS_KEY },
    headers: { Authorization: PEXELS_KEY }
  });
  return res_videos.data;
}

export async function fetchGifs(query){
  const res_gifs = await axios.get("https://api.giphy.com/v1/gifs/search",{
    params: {api_key: GIPHY_KEY, q: query, limit:20 },
  });
  return res_gifs.data.data;
}