import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  function searchHandler(e) {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  }

  return (
    <div className="flex flex-wrap justify-center align-middle pt-6 bg-transparent pb-6">
      <form
        onSubmit={(e) => {
          searchHandler(e);
        }}
        className="flex flex-wrap gap-3"
      >
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          type="text"
          placeholder="Search anything..."
          className="p-4 w-140 border-1 outline-0 rounded-2xl "
        />
        <button className="bg-gray-600 px-3 py-2 w-25 rounded-2xl transition-transform active:scale-80 cursor-pointer">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
