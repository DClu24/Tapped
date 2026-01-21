import { useEffect, useState } from 'react';
import { beerAPI } from '../api';
import type { Beer } from '../types';
import { showError, logError } from '../utils/errorHandling';

export default function ManageBeers() {
  const [beers, setBeers] = useState<Beer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBeer, setEditingBeer] = useState<Beer | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    brewery: 'Local Brew Co.',
    style: '',
    abv: 5.0,
    ibu: 30,
    description: '',
    tags: '',
    ingredients: '',
    seasonal: false,
  });

  useEffect(() => {
    fetchBeers();
  }, []);

  const fetchBeers = async () => {
    try {
      const response = await beerAPI.getAll();
      setBeers(response.data);
    } catch (error) {
      logError('ManageBeers.fetchBeers', error);
      showError(error, 'Failed to fetch beers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const beerData = {
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      ingredients: formData.ingredients.split(',').map(i => i.trim()).filter(Boolean),
    };

    try {
      if (editingBeer) {
        await beerAPI.update(editingBeer._id, beerData);
      } else {
        await beerAPI.create(beerData);
      }
      
      await fetchBeers();
      resetForm();
    } catch (error) {
      logError('ManageBeers.handleSubmit', error);
      showError(error, 'Failed to save beer');
    }
  };

  const handleEdit = (beer: Beer) => {
    setEditingBeer(beer);
    setFormData({
      name: beer.name,
      brewery: beer.brewery,
      style: beer.style,
      abv: beer.abv,
      ibu: beer.ibu || 0,
      description: beer.description,
      tags: beer.tags.join(', '),
      ingredients: beer.ingredients?.join(', ') || '',
      seasonal: beer.seasonal,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this beer?')) return;
    
    try {
      await beerAPI.delete(id);
      await fetchBeers();
    } catch (error) {
      logError('ManageBeers.handleDelete', error);
      showError(error, 'Failed to delete beer');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      brewery: 'Local Brew Co.',
      style: '',
      abv: 5.0,
      ibu: 30,
      description: '',
      tags: '',
      ingredients: '',
      seasonal: false,
    });
    setEditingBeer(null);
    setShowForm(false);
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Manage Beers</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
        >
          {showForm ? 'Cancel' : 'Add New Beer'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {editingBeer ? 'Edit Beer' : 'Add New Beer'}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brewery *</label>
              <input
                type="text"
                required
                value={formData.brewery}
                onChange={(e) => setFormData({ ...formData, brewery: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Style *</label>
              <input
                type="text"
                required
                value={formData.style}
                onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ABV (%) *</label>
              <input
                type="number"
                step="0.1"
                required
                value={formData.abv}
                onChange={(e) => setFormData({ ...formData, abv: parseFloat(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">IBU</label>
              <input
                type="number"
                value={formData.ibu}
                onChange={(e) => setFormData({ ...formData, ibu: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <input
                  type="checkbox"
                  checked={formData.seasonal}
                  onChange={(e) => setFormData({ ...formData, seasonal: e.target.checked })}
                  className="mr-2"
                />
                Seasonal Beer
              </label>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="hoppy, citrus, bitter"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ingredients (comma-separated)
            </label>
            <input
              type="text"
              value={formData.ingredients}
              onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              placeholder="Cascade hops, 2-row malt"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              {editingBeer ? 'Update Beer' : 'Create Beer'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Style</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ABV</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Views</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {beers.map((beer) => (
              <tr key={beer._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{beer.name}</div>
                  <div className="text-sm text-gray-500">{beer.brewery}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{beer.style}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{beer.abv}%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{beer.viewCount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(beer)}
                    className="text-primary-600 hover:text-primary-900 mr-4"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(beer._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
