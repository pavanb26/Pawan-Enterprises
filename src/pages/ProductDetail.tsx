import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle, Package, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/products" className="text-primary mt-4 inline-block">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-16 md:py-20">
      <div className="container">

        {/* Back */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Image */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[350px] object-cover rounded-lg"
            />
          </div>

          {/* Details */}
          <div>

            {/* Brand */}
            <span className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-medium">
              {product.brand}
            </span>

            {/* Title */}
            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Description */}
            <p className="mt-4 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Pack */}
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <Package className="h-4 w-4" />
              Pack Size: <span className="font-semibold">{product.packSize}</span>
            </div>

            {/* Benefits */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Key Benefits
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">

              <a
                href={`https://wa.me/919876543210?text=Hi, I am interested in ${product.name}`}
                target="_blank"
                className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-green-600 transition shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

            </div>

          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex gap-2 md:hidden">
        <a
          href={`https://wa.me/919876543210?text=Hi, I am interested in ${product.name}`}
          className="flex-1 text-center bg-green-500 text-white py-2 rounded-md"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919876543210"
          className="flex-1 text-center border py-2 rounded-md"
        >
          Call
        </a>
      </div>

    </div>
  );
};

export default ProductDetail;