import ItemsCarousel from '../shared/ItemsCarousel';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
const ProductsRow = ({ data, objects }) => {
  const products = objects.map((obj) =>
    obj.data.products.map((product) => product[0])
  )[0];
  const searchQuery = useSelector((state) => state.search.searchQuery);
  const filteredItems = products.filter((item) =>
    item?.brand?.toLowerCase().includes(searchQuery.toLowerCase()) || item?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <section>
      {data.show_header && (
        <div className="flex items-center justify-between h-16">
          <h2 className="font-bold text-[26px] _text-default">{data.title}</h2>
          {data.show_view_all && (
            <span className="text-green-700 font-bold cursor-pointer text-lg">
              {data.title_action}
            </span>
          )}
        </div>
      )}
      <ItemsCarousel topItems={filteredItems} />
    </section>
  );
};
ProductsRow.propTypes = {
  data: PropTypes.shape({
    show_header: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    show_view_all: PropTypes.bool,
    title_action: PropTypes.string,
  }).isRequired,
  objects: PropTypes.arrayOf(
    PropTypes.shape({
      data: PropTypes.shape({
        products: PropTypes.arrayOf(
          PropTypes.arrayOf(
            PropTypes.shape({
              id: PropTypes.string.isRequired,
              name: PropTypes.string.isRequired,
              price: PropTypes.number.isRequired,
              // Add other product properties here
            })
          )
        ).isRequired,
      }).isRequired,
    })
  ).isRequired,
};
export default ProductsRow;
