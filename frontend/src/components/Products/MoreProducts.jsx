import { ItemsCarousel } from '../home';
import PropTypes from 'prop-types';
const MoreProducts = ({ title, products }) => {
  return (
    <section className="mt-2">
      <div className="flex items-center justify-between h-16">
        <h2 className="font-semibold text-[24px] _text-default px-4 lg:px-0">
          {title}
        </h2>
      </div>
      <ItemsCarousel topItems={products} />
    </section>
  );
};
MoreProducts.propTypes = {
  title: PropTypes.string.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      // Define the shape of the product object based on your requirements
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      // Add other product properties here
    })
  ).isRequired,
};
export default MoreProducts;
