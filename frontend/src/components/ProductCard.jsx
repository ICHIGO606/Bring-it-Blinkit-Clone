import AddToCartButton from './shared/AddToCartButton';
import PropTypes from 'prop-types'
import { FaHeart } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { FaRegHeart } from "react-icons/fa";
import { addItem, removeItem } from '../store/wish';
import { useEffect, useState } from 'react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useNavigate } from 'react-router-dom';
const ProductCard = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [added, setadded] = useState(false);
  const { cartItems } = useAppSelector((state) => state.WishSlice);
  const itemInCart = cartItems?.filter(
    (item) => item.product.id === data.product_id.toString()
  )[0];
  useEffect(() => {
    if (itemInCart) {
      setadded(true);
    }
    else {
      setadded(false)
    }
  }, [itemInCart])
  const { product_id, name, unit, price, mrp, image_url, discount } = data;
  const cartProduct = {
    id: product_id.toString(),
    title: name,
    subTitle: unit,
    image: image_url,
    price,
    mrp,
  };
  const add = (e) => {
    e.stopPropagation();
    dispatch(addItem({ ...cartProduct }));
    // setadded(true);
  };

  const remove = (e) => {
    e.stopPropagation();
    dispatch(removeItem(cartProduct.id));
    // setadded(false);
  };

  return (
    <div
      className="_card h-[270px] w-[180px] relative flex  mb-2 mx-auto sm:mx-0" onClick={()=>navigate(`/product`,{state:{image_url,name,price,mrp}})}>
      {data.offer && (
        <div className="absolute bg-blue-600 text-white px-3 py-1 text-xs font-medium -left-[1px] top-4 rounded-tr-xl rounded-br-xl uppercase">
          {data.offer}
        </div>
      )}
      <div className="h-[154px] w-154px ">
        {!added ? <div className='relative z-10 cursor-pointer' onClick={add}>
          <FaRegHeart className='right-0 absolute top-2 text-xl text-yellow-400' />
        </div> :
          <div className='relative z-10 cursor-pointer' onClick={remove}>
            <FaHeart className='right-0 absolute top-2 text-xl text-yellow-400' />
          </div>}
        <img src={image_url} alt="" className="h-full w-full p-2" />
      </div>
      <div className="overflow-hidden text-left flex flex-col mt-auto">
        <div className="_text-default text-[13px] font-medium leading-tight line-clamp-2 mb-0.5">
          {name}
        </div>
        <div className="text-sm _text-muted truncate mb-3">{unit}</div>
        <div className="flex items-center justify-between mt-auto">
          {discount ? (
            <div className="flex flex-col">
              <span className="text-[14px] _text-default font-semibold leading-none">
                ₹{price}
              </span>
              <del className="text-xs text-gray-400">₹{mrp}</del>
            </div>
          ) : (
            <div>
              <span className="text-[14px] _text-default">₹{mrp}</span>
            </div>
          )}
          <div className="h-9 w-[90px]">
            <AddToCartButton product={cartProduct} />
          </div>
        </div>
      </div>
    </div>
  );
};
ProductCard.propTypes = {
  data: PropTypes.shape({
    product_id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    unit: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    mrp: PropTypes.number.isRequired,
    image_url: PropTypes.string.isRequired,
    discount: PropTypes.string, // Assuming discount is optional
    offer: PropTypes.string, // Assuming offer is optional
  }).isRequired,
};
export default ProductCard;
