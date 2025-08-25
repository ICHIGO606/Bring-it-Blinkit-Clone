import { useEffect } from 'react';
import Header from './shared/Header';
import Footer from './shared/Footer';
import BrandPromotion from './BrandPromotion';
import CartButtonBig from './cart/CartButtonBig';
import Modal from './Modal';
import { CartPanel } from './cart';
import { useAppSelector } from '../hooks/useAppSelector';
import PropTypes from 'prop-types';
import WishListPanel from './cart/WishList';
const Layout = ({ noFooter, component }) => {
  const modalShown = useAppSelector((state) => state.modal.visible);
  const cartShown = useAppSelector((state) => state.ui.cartPanel);
  const wishlistshow = useAppSelector((state)=>state.wishList.cartPanel)

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div>
        <Header />
        <main className="pt-28 sm:pt-24">{component}</main>
        {!noFooter && (
          <>
            <BrandPromotion />
            <Footer />
          </>
        )}
        <CartButtonBig />
      </div>
      {cartShown && <CartPanel />}
      {modalShown && <Modal />}
      {wishlistshow && <WishListPanel/>}
    </>
  );
};
Layout.propTypes = {
  noFooter: PropTypes.bool,
  component: PropTypes.element.isRequired,
};
export default Layout;
