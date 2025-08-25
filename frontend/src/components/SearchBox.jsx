import { FiSearch } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '../store/search';
const SearchBox = () => {
  const dispatch = useDispatch();

  const handleSearchChange = (event) => {
    dispatch(setSearchQuery(event.target.value));
  };
  return (
    <div className="_searchbox">
      <FiSearch
        className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400"
        size={24}
      />
      <input
        type="text"
        placeholder="Search for products"
        onChange={handleSearchChange}
        className="outline-none w-full text-[14px]"
      />
    </div>
  );
};

export default SearchBox;
