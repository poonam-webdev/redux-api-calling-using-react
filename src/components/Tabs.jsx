import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
  const tabs = ['photos','videos','gifs']

  const dispatch = useDispatch()

  const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='mt-4 mx-4'>
      {tabs.map(function(elem,idx){
        return (
          <button 
          className={`${(activeTab==elem ?'bg-blue-400':'bg-gray-500')} border-transparent pt-2 pb-2 px-4 mx-4 rounded cursor-pointer uppercase`}
          key={idx} 
          onClick={()=>{
          dispatch(setActiveTabs(elem))
        }}>{elem}</button>
      )
      })}
    </div>
  )
}

export default Tabs