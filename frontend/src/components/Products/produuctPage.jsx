import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AddToCartButton } from '../shared';

const ProductPage = () => {
  const [review, setReview] = useState('');
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);

  const location = useLocation();
  const product = location.state || {}; 
  const {
    image_url = 'https://via.placeholder.com/300',
    price = 0,
    mrp = 0,
    name = 'Unknown Product',
    description = 'This is a great product that can change your life!',
  } = product;

  const cartProduct = {
    id: product.toString(),
    title: name,
    subTitle: 'unit',
    image: image_url,
    price,
    mrp,
  };

  // Load reviews from localStorage when the component mounts
  useEffect(() => {
    const storedReviews = localStorage.getItem(`reviews-${cartProduct.title}`);
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews)); // Parse and set reviews from localStorage
    }
  }, [cartProduct.id]);

  // Handle the submission of a review
  const handleReviewSubmit = (e) => {
    e.preventDefault();

    if (review.trim() === '' || rating === 0) {
      alert('Please provide a valid review and rating.');
      return;
    }

    const newReview = { reviewText: review, rating };

    // Update reviews state by adding the new review to the existing reviews
    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);

    // Save updated reviews to localStorage, maintaining unique storage key per product
    localStorage.setItem(`reviews-${cartProduct.title}`, JSON.stringify(updatedReviews));

    // Clear the review input field and reset rating
    setReview('');
    setRating(0);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left side - Product Image */}
        <div className="flex justify-center bg-white p-6 rounded-lg shadow-xl hover:scale-105 transition-all ease-in-out duration-300">
          <img
            src={image_url}
            alt={name}
            className="w-full max-w-md rounded-lg"
          />
        </div>

        {/* Right side - Product Details */}
        <div className="flex flex-col space-y-8 bg-gradient-to-r from-green-100 via-white to-green-50 p-6 rounded-lg shadow-xl h-fit justify-center">
          <h1 className="text-3xl font-semibold text-gray-900">{name}</h1>
          <p className="text-2xl font-bold text-green-600">${price}</p>
          <p className="text-sm text-gray-500 line-through">{mrp ? `MRP: $${mrp}` : null}</p>
          <p className="text-gray-700">{description}</p>

          <div className="space-x-4 mt-6 flex">
            <div className="h-12 w-[30%]">
              <AddToCartButton product={cartProduct} />
            </div>
            <button className="bg-green-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 ease-in-out">
             Add to Wish List
            </button>
          </div>

          {/* Cart Count Display */}
          {/* <p className="text-gray-500 mt-4">Items in Cart: {cartCount}</p> */}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Customer Reviews</h2>

        {/* Review Form */}
        <form onSubmit={handleReviewSubmit} className="mb-10">
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Write your review here..."
            rows="4"
            className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-300 ease-in-out"
          />
          
          <div className="mt-4">
            {/* Rating System */}
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">⭐</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                  onClick={() => setRating(star)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 bg-green-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 ease-in-out"
          >
            Submit Review
          </button>
        </form>

        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.length > 0 ? (
            reviews.map((rev, index) => (
              <div key={index} className="p-6 bg-gradient-to-r from-green-50 via-white to-green-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div> {/* Placeholder for avatar */}
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-yellow-500 ${star <= rev.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mt-2">{rev.reviewText}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
