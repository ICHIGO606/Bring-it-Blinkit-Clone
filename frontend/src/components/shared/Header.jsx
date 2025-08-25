import { FaRegUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { CartButton } from '../cart';
import LocationPicker from '../LocationPicker';
import SearchBox from '../SearchBox';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { showWishList} from '../../store/wishlist';

// import axios from 'axios';
const Header = () => {
  const dispatch = useAppDispatch();
  const [data, setdata] = useState();
  useEffect(() => {
    if (localStorage.getItem("login") != null) {
      setdata(localStorage.getItem("login"));
    }
  }, [])
  return (
    <header className="_nav px-2 sm:px-0">
      <div className="_header sm:flex h-full">
        <div className="hidden sm:flex max-w-[150px] md:max-w-[178px] w-full cursor-pointer sm:hover:bg-gray-50 items-center justify-center border-r _border-light">
          <Link to={'/'}>
            <span className="font-black text-[32px] md:text-[38px] text-yellow-400 tracking-tight">
              bring<strong className="text-green-600">It</strong>
            </span>
          </Link>
        </div>
        <div className="w-full sm:w-[240px] xl:w-[320px] py-4 px-1 sm:p-0 _header_loc flex items-center sm:justify-center cursor-pointer sm:hover:bg-gray-50">
          <LocationPicker />
        </div>
        <div className="flex-1 relative _header_search">
          <SearchBox />
        </div>
        <div className="flex items-center _header_login justify-center  max-w-[80px] lg:max-w-[160px] w-full ">
          <Link to={"/login"} className="font-medium _text-default hidden sm:block" onClick={() => {
            localStorage.removeItem("login");
            setdata(null);
          }}>
            {data != undefined ? <button className='bg-red-400 pl-8 p-3 pr-8 rounded-md text-white'>LogOut</button> : <button className='bg-blue-400 hover:bg-blue-500 pl-8 p-3 pr-8 rounded-md text-white'>Login</button>}
          </Link>
          <span className="sm:hidden _text-default">
            <FaRegUser size={22} />
          </span>
        </div>
        {data && <button className='bg-yellow-400 rounded-lg m-4 p-3 pl-8 pr-8 text-white '
        onClick={() => dispatch(showWishList())} >Wish List</button>}
        <div className="py-2 hidden md:flex h-full items-center mr-8 ml-3">
          <CartButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
