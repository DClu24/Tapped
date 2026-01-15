import { Link } from 'react-router-dom';
import type { Beer } from '../types';

interface BeerCardProps {
  beer: Beer;
}

export default function BeerCard({ beer }: BeerCardProps) {
  return (
    <Link
      to={`/beer/${beer._id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-900">{beer.name}</h3>
        {beer.seasonal && (
          <span className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full font-semibold">
            Seasonal
          </span>
        )}
      </div>
      
      <p className="text-gray-600 text-sm mb-2">{beer.brewery}</p>
      <p className="text-gray-700 font-medium mb-3">{beer.style}</p>
      
      <div className="flex gap-4 text-sm text-gray-600 mb-3">
        <span className="font-semibold">{beer.abv}% ABV</span>
        {beer.ibu && <span>{beer.ibu} IBU</span>}
      </div>
      
      <p className="text-gray-600 text-sm line-clamp-2 mb-3">{beer.description}</p>
      
      {beer.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {beer.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
