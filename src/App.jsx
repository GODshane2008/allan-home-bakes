// Project Structure // allan-home-bakes/ // ├── public/ // ├── src/ // │   ├── App.jsx // │   ├── main.jsx // │   └── index.css // ├── package.json // ├── vite.config.js // └── tailwind.config.js

export default function AllanHomeBakes() { const products = [ { name: 'Mango Cookies', desc: 'Freshly baked cookies with rich mango flavor and a soft buttery texture.', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1200&auto=format&fit=crop' }, { name: 'Choco Cookies', desc: 'Classic chocolate cookies loaded with deep cocoa goodness.', image: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?q=80&w=1200&auto=format&fit=crop' }, { name: 'Vanilla Cookies', desc: 'Light, aromatic vanilla cookies baked fresh every day.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop' }, { name: 'Butter Cookies', desc: 'Golden buttery cookies with a rich melt-in-your-mouth taste.', image: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=1200&auto=format&fit=crop' } ];

return ( <div className="min-h-screen bg-orange-50 text-gray-800"> <header className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"> <img
src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1600&auto=format&fit=crop"
alt="Bakery"
className="absolute inset-0 w-full h-full object-cover"
/> <div className="absolute inset-0 bg-black/50" />

<div className="relative z-10 text-center px-6 max-w-3xl">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-wide">
        Allan Home Bakes & Co
      </h1>
      <p className="text-base sm:text-lg md:text-2xl text-orange-100 mb-8">
        Homemade happiness baked fresh every day 🍪
      </p>
      <button className="bg-orange-500 hover:bg-orange-600 transition px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-white text-base sm:text-lg shadow-xl w-full sm:w-auto">
        Order Now
      </button>
    </div>
  </header>

  <section className="py-20 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-14">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Signature Cookies</h2>
      <p className="text-gray-600 text-lg">
        Freshly baked with love, premium ingredients, and homemade flavor.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
      {products.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-56 sm:h-64 w-full object-cover"
          />

          <div className="p-5 sm:p-6">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3">{item.name}</h3>
            <p className="text-gray-600 mb-5">{item.desc}</p>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl transition">
              Buy Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>

  <section className="bg-white py-20 px-6">
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
      <img
        src="https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?q=80&w=1200&auto=format&fit=crop"
        alt="Fresh Bakery"
        className="rounded-3xl shadow-xl h-[300px] sm:h-[400px] md:h-[450px] object-cover w-full"
      />

      <div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h2>
        <p className="text-base sm:text-lg text-gray-600 leading-7 sm:leading-8 mb-6">
          Allan Home Bakes & Co brings the warmth of homemade baking to every cookie.
          Our bakery focuses on fresh ingredients, handcrafted recipes, and flavors that
          make every bite special.
        </p>

        <p className="text-base sm:text-lg text-gray-600 leading-7 sm:leading-8">
          From buttery classics to fruity delights and rich chocolate treats, every batch
          is baked with care and passion.
        </p>
      </div>
    </div>
  </section>

  <section className="py-20 px-6 text-center">
    <h2 className="text-3xl sm:text-4xl font-bold mb-6">Freshly Baked Daily ✨</h2>
    <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
      Perfect for tea time, gifting, parties, and sweet cravings.
    </p>

    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-2xl text-base sm:text-lg shadow-xl transition w-full sm:w-auto">
      Contact Us
    </button>
  </section>

  <footer className="bg-gray-900 text-white py-8 text-center">
    <h3 className="text-xl sm:text-2xl font-semibold mb-2">Allan Home Bakes & Co</h3>
    <p className="text-gray-400">Homemade cookies crafted with love 🍪</p>
  </footer>
</div>

); }
