import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { beerAPI } from '../api';
import { logError, getErrorMessage } from '../utils/errorHandling';
import type { Beer } from '../types';

export default function BeerDetail() {
  const { id } = useParams<{ id: string }>();
  const [beer, setBeer] = useState<Beer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBeer = async () => {
      if (!id) return;
      
      try {
        const response = await beerAPI.getById(id);
        setBeer(response.data);
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(errorMessage);
        logError('BeerDetail.fetchBeer', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBeer();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !beer) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-red-600">{error || 'Beer not found'}</div>
        <div className="text-center mt-4">
          <Link to="/taps" className="text-primary-600 hover:underline">
            Back to tap list
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/taps" className="text-primary-600 hover:underline mb-6 inline-block">
        ← Back to tap list
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{beer.name}</h1>
            <p className="text-xl text-gray-600">{beer.brewery}</p>
          </div>
          {beer.seasonal && (
            <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-semibold">
              Seasonal
            </span>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Details</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-semibold text-gray-600">Style</dt>
                <dd className="text-lg text-gray-900">{beer.style}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-gray-600">ABV</dt>
                <dd className="text-lg text-gray-900">{beer.abv}%</dd>
              </div>
              {beer.ibu && (
                <div>
                  <dt className="text-sm font-semibold text-gray-600">IBU</dt>
                  <dd className="text-lg text-gray-900">{beer.ibu}</dd>
                </div>
              )}
            </dl>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{beer.description}</p>
          </div>
        </div>

        {beer.tags.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Characteristics</h3>
            <div className="flex flex-wrap gap-2">
              {beer.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {beer.ingredients && beer.ingredients.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Ingredients</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {beer.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
