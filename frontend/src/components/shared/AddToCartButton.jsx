import axios from 'axios';
import { IoAddSharp, IoRemoveSharp } from 'react-icons/io5';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { addItem, removeItem, loadUserCart } from '../../store/cart';
import PropTypes from 'prop-types';
import { useEffect } from 'react';

const AddToCartButton = ({ product, size }) => {
  const { cartItems } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Fetch the cart data on component mount
    const username = localStorage.getItem('login');
    if (username) {
      dispatch(loadUserCart(username));
    }
  }, [dispatch]);

  const itemInCart = cartItems?.find((item) => item.id === product?.id) || {};
  const itemCount = itemInCart.quantity || 0;

  const updateCartBackend = async (quantity) => {
    try {
      await axios.post('http://localhost:4000/addtocart', {
        username: localStorage.getItem('login'),
        id: product?.id,
        name: product?.title,
        image: product?.image,
        price: product?.price,
        mrp: product?.mrp,
        unit: quantity,
      });
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const add = async (e) => {
    e.stopPropagation();
    dispatch(addItem({ ...product })); // Update Redux
    await updateCartBackend(itemCount + 1); // Update backend
  };

  const remove = async (e) => {
    e.stopPropagation();
    if (itemCount > 0) {
      dispatch(removeItem(product?.id)); // Update Redux
      await updateCartBackend(itemCount - 1); // Update backend
    }
  };

  const handleItemAdd = async (e) => {
    e.stopPropagation();
    dispatch(addItem({ ...product }));
    await updateCartBackend(1);
  };

  return itemCount > 0 ? (
    <div
      className={`flex h-full w-full justify-around rounded-lg uppercase font-bold text-sm bg-[#0c831f] cursor-pointer ${
        size === 'lg' ? 'text-lg' : 'text-normal'
      }`}
    >
      <button
        onClick={remove}
        type="button"
        className="flex items-center justify-center w-8"
      >
        <IoRemoveSharp size={18} className="text-white" />
      </button>
      <span className="flex items-center justify-center text-white">
        {itemCount}
      </span>
      <button
        onClick={add}
        type="button"
        className="flex items-center justify-center w-8"
      >
        <IoAddSharp size={18} className="text-white" />
      </button>
    </div>
  ) : (
    <button
      type="button"
      className={`_add_to_cart ${size === 'lg' ? 'text-md' : 'text-sm'}`}
      onClick={handleItemAdd}
    >
      Add
    </button>
  );
};

AddToCartButton.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    mrp: PropTypes.number.isRequired,
  }).isRequired,
  size: PropTypes.oneOf(['lg', 'sm']).isRequired,
};

export default AddToCartButton;
