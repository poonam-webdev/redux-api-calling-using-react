import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()

  const addToCollection = (item) => {
    console.log("result card add to collection works.")
    dispatch(addCollection(item))
    dispatch(addedToast())
  };

  return (
    <div className="w-[16vw] relative h-75 rounded-tr-4xl mb-4">
      <a target="_blank" href={item.url} className="h-full">
        {item.type == "photo" ? (
          <img className="h-full w-full object-cover object-center rounded-tr-4xl" src={item.src} alt="" />) : ("")}

        {item.type == "video" ? (
          <video className="h-full w-full object-cover rounded-tr-4xl" autoPlay loop muted>
            <source src={item.src} type="video/mp4" />
            Your browser does not support this video.
          </video>
        ) : (
          ""
        )}

        {item.type == "gif" ? (
          <img src={item.src} className="h-full w-full object-cover" alt="" />
        ) : (
          ""
        )}
      </a>

      <div
        id="bottom"
        className="flex justify-between items-center gap-2 w-full px-2 py-5 absolute bottom-0 text-white"
      >
        <h2 className="text-sm font-semibold capitalize">{item.title}</h2>
        <button onClick={()=>{
          console.log("button works.")
          addToCollection(item)
        }} className="bg-blue-400 cursor-pointer py-1 px-3 rounded-lg active:scale-90">
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
