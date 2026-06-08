/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Product, ProductInput } from './types';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';
import { Plus, Boxes, RefreshCw } from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      // We assume public access based on RLS config
      const { data, error: sbError } = await supabase
        .from('products')
        .select('*')
        .order('name', { ascending: true });

      if (sbError) throw sbError;
      setProducts(data || []);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError('Falha ao carregar os dados. Verifique sua conexão e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSaveProduct = async (productData: ProductInput, id?: string) => {
    try {
      if (id) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('products')
          .insert([productData]);
        if (error) throw error;
      }
      
      await fetchProducts(); // Refresh list
      closeForm();
    } catch (err: any) {
      console.error('Error saving product:', err);
      throw new Error('Falha ao salvar. Tente novamente.');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      await fetchProducts();
    } catch (err: any) {
      console.error('Error deleting product:', err);
      alert('Erro ao excluir produto.');
    }
  };

  const openNewForm = () => {
    setProductToEdit(null);
    setIsFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setProductToEdit(product);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setProductToEdit(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Boxes size={24} />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                Gerenciador de estoque
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={fetchProducts}
                className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-all"
                title="Atualizar dados"
                disabled={loading}
              >
                <RefreshCw size={20} className={loading ? 'animate-spin opacity-50' : ''} />
              </button>
              <button
                onClick={openNewForm}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">Novo Produto</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between shadow-sm">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-red-500 hover:text-red-800">
              ✖
            </button>
          </div>
        )}

        {loading && products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium">Carregando painel de controle...</p>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            {products.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  <Boxes size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Nenhum produto cadastrado</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  Seu estoque está vazio. Comece adicionando seu primeiro produto para visualizar o dashboard completo.
                </p>
                <button
                  onClick={openNewForm}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Cadastrar Produto
                </button>
              </div>
            ) : (
              <>
                <Dashboard products={products} />
                <ProductList 
                  products={products} 
                  onEdit={openEditForm} 
                  onDelete={handleDeleteProduct} 
                />
              </>
            )}
          </div>
        )}
      </main>

      {isFormOpen && (
        <ProductForm 
          product={productToEdit} 
          onSave={handleSaveProduct} 
          onCancel={closeForm} 
        />
      )}
    </div>
  );
}

