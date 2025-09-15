"use client";

const destinations = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    price: "$1200",
    image: "/paris.png",
    description:
      "Visit the Eiffel Tower, Louvre Museum, and enjoy the romantic vibes of Paris.",
  },
  {
    id: 2,
    name: "Maldives",
    country: "Indian Ocean",
    price: "$2500",
    image: "/maldives.png",
    description:
      "Relax on stunning white-sand beaches, luxury resorts, and turquoise waters.",
  },
  {
    id: 3,
    name: "Tokyo",
    country: "Japan",
    price: "$1800",
    image: "/tokyo.png",
    description:
      "Experience vibrant city life, anime culture, and delicious Japanese cuisine.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        ✈️ Travel Destinations Explorer
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {destinations.map((place) => (
          <div
            key={place.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-2xl font-semibold">{place.name}</h2>
              <p className="text-gray-600">{place.country}</p>
              <p className="mt-2 font-bold text-green-600">{place.price}</p>

              <a
                href={`/destination/${place.id}`}
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                View Details
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
