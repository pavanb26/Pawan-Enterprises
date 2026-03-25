import { Link } from "react-router-dom";

const ProductCard = ({ product }) => (
  <div className="group flex flex-col h-full bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

    {/* Clickable Area */}
    <Link to={`/products/${product.id}`} className="flex flex-col flex-1">

      {/* Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />

        <span className="absolute top-3 left-3 bg-primary text-white text-xs px-2 py-1 rounded">
          {product.brand}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">

        <h3 className="text-sm font-semibold text-gray-900 text-center">
          {product.name}
        </h3>

        <p className="mt-2 text-xs text-gray-500 text-center line-clamp-2">
          {product.description}
        </p>

        <div className="flex-1" />

        {/* View Details */}
        <span className="mt-4 text-center text-xs text-primary font-medium group-hover:underline">
          View Details →
        </span>

      </div>

    </Link>

    {/* WhatsApp Button (OUTSIDE Link) */}
    <div className="p-4 pt-0">
      <a
        href={`https://wa.me/919876543210?text=Hi, I am interested in ${product.name}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-sm bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
      >
        WhatsApp
      </a>
    </div>

  </div>
);

export default ProductCard;
