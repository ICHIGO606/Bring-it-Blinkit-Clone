import { IoClose } from 'react-icons/io5';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import AddToCartButton from '../shared/AddToCartButton';
import Misc from '../../lib/data/layout.json';
import { shuffleItems } from '../../utils/helper';
import PropTypes from 'prop-types';
import { hideWishList } from '../../store/wishlist';
import { FaHeart } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { removeItem } from '../../store/wish';
const WishListPanelItem = (props) => {
  const dispatch = useDispatch();
  const remove = (e) => {
    e.stopPropagation();
    dispatch(removeItem(id));
  };
  const { image, title, subTitle, price, mrp, id } = props.product;
  return (
    <div className="flex p-4 relative gap-4 border-t _border-muted">
      <div className=' z-10  cursor-pointer' onClick={remove}>
        <FaHeart className='right-[6%] absolute top-4 text-xl text-yellow-400' />
      </div>
      <div>
        <div className="h-[72px] w-[72px] border rounded-[4px] overflow-hidden">
          <img src={image} alt="" className="h-full w-full" />
        </div>
      </div>
      <div className="text-left flex flex-col flex-1">
        <div className="_text-default text-[15px] leading-tight mb-2">
          {title}
        </div>
        <div className="text-sm _text-muted truncate mb-3">{subTitle}</div>
        <div className="flex items-center justify-between mt-auto">
          {mrp ? (
            <div className="flex gap-2 items-center">
              <span className="text-[15px] text-black font-bold leading-none">
                ₹{price}
              </span>
              <del className="text-[14px] text-gray-500">₹{mrp}</del>
            </div>
          ) : (
            <div>
              <span className="text-[14px] _text-default">₹{price}</span>
            </div>
          )}
          <div className="h-9 w-[90px]">
            <AddToCartButton product={props.product} />
          </div>
        </div>
      </div>
    </div>
  );
};

const WishListPanel = () => {
  const dispatch = useAppDispatch();
  const { totalQuantity, cartItems } =
    useAppSelector((state) => state.WishSlice);
  const productItems = Misc.filter((item) => item.type === 77).map(
    (el) => el.objects
  );
  const allProducts = [];

  productItems.forEach((obj) => {
    const items = obj[0].data.products.map((product) => product[0]);
    allProducts.push(...items);
  });
  const addedProducts = cartItems.map((item) => item.product.id);
  const otherProducts = allProducts.filter(
    (item) => !addedProducts.includes(item.product_id.toString())
  );
  shuffleItems(otherProducts).slice(0, 10);

  return (
    <div className="fixed inset-0 h-screen w-screen z-50 overflow-hidden p-4">
      <div
        className="absolute z-10 inset-0 bg-black bg-opacity-[.65]"
        onClick={() => dispatch(hideWishList())}
      />
      <aside className="_drawer flex flex-col overflow-y-auto overflow-x-hidden">
        <div className="sticky top-0 bg-white flex items-center justify-between p-4">
          <h2 className="font-extrabold text-2xl _text-default">My WishList</h2>
          <IoClose
            size={24}
            className="cursor-pointer"
            onClick={() => dispatch(hideWishList())}
          />
        </div>
        {totalQuantity === 0 ? (
          <div className="flex-1 bg-white p-6">
            <div className="flex flex-col gap-3 justify-center items-center text-center">
              <img src="empty-cart.webp" alt="" className="h-36 w-36" />
              <h3 className="font-bold text-lg leading-tight">
                You don`t have any items in your WishList
              </h3>
              <p className="text-sm _text-default mb-2">
                Your favourite items are just a click away
              </p>
              <button
                type="button"
                onClick={() => dispatch(hideWishList())}
                className="bg-[#0c831f] text-white rounded-[8px] px-4 py-3 leading-none text-[13px] font-medium cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1">
              <div className="space-y-3 my-3">
                <div className="bg-white border-y _border-muted">
                  <div className="divide-y-1">
                    {cartItems.map((item) => (
                      <WishListPanelItem key={item.product.id} {...item} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
WishListPanelItem.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    subTitle: PropTypes.string,
    price: PropTypes.number.isRequired,
    mrp: PropTypes.number,
    id: PropTypes.string.isRequired
  }).isRequired,
};
export default WishListPanel;
