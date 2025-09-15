"use client";

import { useParams } from "next/navigation";

const destinations = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    price: "$1200",
    image: "/paris.png",
    description:
      "Paris, the City of Light, is famous for its iconic landmarks such as the Eiffel Tower, Louvre Museum, and Notre Dame Cathedral. A perfect mix of romance, culture, and history.",
  },
  {
    id: 2,
    name: "Maldives",
    country: "Indian Ocean",
    price: "$2500",
    image: "/maldives.png",
    description:
      "The Maldives is a tropical paradise known for its luxury resorts, clear turquoise waters, coral reefs, and unmatched serenity. Ideal for honeymoons and vacations.",
  },
  {
    id: 3,
    name: "Tokyo",
    country: "Japan",
    price: "$1800",
    image: "/tokyo.png",
    description:
      "Tokyo offers a unique blend of tradition and modernity. From ancient temples to futuristic skyscrapers, anime culture, and the best sushi in the world.",
  },
];

export default function DestinationDetails() {
  const params = useParams();
  const destinationId = Number(params?.id);
  const place = destinations.find((d) => d.id === destinationId);

  if (!place) {
    return <p className="text-center mt-20 text-red-600">Destination not found!</p>;
  }

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-6 flex justify-center">
      <div className="max-w-3xl bg-white shadow-lg rounded-xl overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-8">
          <h1 className="text-3xl font-bold">{place.name}</h1>
          <p className="text-gray-600">{place.country}</p>
          <p className="mt-2 font-bold text-green-600">{place.price}</p>

          <p className="mt-6 text-gray-700">{place.description}</p>

          <div className="mt-8 text-center">
            <a
              href="mailto:travel@explorer.com"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
