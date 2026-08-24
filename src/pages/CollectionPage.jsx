import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection, clearToast } from "../redux/features/collectionSlice"
import { Link } from "react-router-dom"

const CollectionPage = () => {
  const collection = useSelector((state)=>state.collection.items)

  const dispatch = useDispatch()

  const clearTheCollection = () =>{
    dispatch(clearCollection())
    dispatch(clearToast())
  }

  return (
    <div>
      {collection.length > 0? 
      (<div className="flex justify-between px-9 pt-4">
        <p className="text-xl font-semibold">Your Collection</p>
        <button className='text-lg rounded bg-amber-600 px-3 py-1 cursor-pointer active:scale-90' onClick={()=>{
          clearTheCollection()
        }}>Clear Collection</button>
      </div>
      ):(<div className="flex flex-wrap justify-center items-center h-150">
          <Link className='text-lg rounded bg-amber-600 px-3 py-1 cursor-pointer active:scale-90' to='/'>Add your Collection</Link>
      </div>)
      }

      <div className='flex justify-start w-full flex-wrap gap-6 overflow-auto px-10 mt-8'>
        {collection.map((item,idx)=>{
          return <div key={idx}>
            <CollectionCard item={item}/>
          </div>
        })}
      </div>
    </div>
  )
}

export default CollectionPage