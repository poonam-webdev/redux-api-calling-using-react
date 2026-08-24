import { useEffect} from 'react'
import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
import { setQuery, setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'
import LoadingCard from './LoadingCard'

const ResultGrid = () => {
  const { query, activeTab, results, loading, error } = useSelector((store)=>store.search)

  const dispatch = useDispatch()

  useEffect(function(){
    if (!query) return 
    const getData = async () => {
      try {
        dispatch(setLoading())
        let data = []
        if(activeTab == 'photos'){
          let response = await fetchPhotos(query)
          data = response.results.map((item)=>({
            id: item.id,
            type: 'photo',
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
            url: item.links.html
          }))
        }
        if (activeTab == 'videos'){
          let response = await fetchVideos(query)
          data = response.videos.map((item)=>({
            id: item.id,
            type: 'video',
            title: item.user.name || 'video',
            thumbnail: item.image,
            src: item.video_files?.find((file) => file.quality === 'hd')?.link
              || item.video_files?.[0]?.link,
            url: item.url
          }))
        }
        if (activeTab == 'gifs'){
          let response = await fetchGifs(query)
          console.log()
          data = response.map((item)=>({
            id: item.id,
            type: 'gif',
            title: item.title || 'gif',
            thumbnail: item.images?.fixed_width?.url,
            src: item.images?.original?.url || item.images?.fixed_width?.url,
            url: item.url
          }))
        }
        dispatch(setResults(data))
        
      } catch (err) {
        dispatch(setError(err.message))
      }
    }
    getData()
  },[query, activeTab, dispatch])

  if(error) return <h1>error...</h1>
  if(loading) return <LoadingCard />

  return (
    <div className='flex justify-evenly w-full flex-wrap gap-6 overflow-auto px-10 mt-8'>
      {results.map((item,idx)=>{
        return <div key={idx}>
          <ResultCard item={item}/>
        </div>
      })}
    </div>
  )
}

export default ResultGrid