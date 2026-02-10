import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import LoadingOverlay from '@/Components/LoadingOverlay';
import LoadingSpinner from '@/Components/LoadingSpinner';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { useState } from 'react';

export default function AdminProductEdit({ auth, product, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: product.category_id || '',
        name: product.name || '',
        description: product.description || '',
        details: product.details || '',
        price: product.price || '',
        status: product.status || 'draft',
        is_featured: product.is_featured || false,
        url: product.url || '',
        order: product.order || 0,
        main_image: null,
        _method: 'PUT',
    });

    const [imagePreview, setImagePreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('main_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.products.update', product.id));
    };

    return (
        <>
            <LoadingOverlay show={processing} message="Atualizando produto..." />
            <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Editar Produto: {product.name}
                </h2>
            }
        >
            <Head title={`Editar ${product.name}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="p-6 space-y-6">
                            {product.main_image && (
                                <div>
                                    <InputLabel value="Imagem Atual" />
                                    <img
                                        src={`/storage/${product.main_image}`}
                                        alt={product.name}
                                        className="mt-2 h-32 w-auto rounded"
                                    />
                                </div>
                            )}

                            <div>
                                <InputLabel htmlFor="category_id" value="Categoria *" />
                                <select
                                    id="category_id"
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    value={data.category_id}
                                    onChange={(e) => setData('category_id', e.target.value)}
                                    required
                                >
                                    <option value="">Selecione uma categoria</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.category_id} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="name" value="Nome *" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="description" value="Descrição" />
                                <textarea
                                    id="description"
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    rows="3"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                                <InputError message={errors.description} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="details" value="Detalhes" />
                                <textarea
                                    id="details"
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    rows="5"
                                    value={data.details}
                                    onChange={(e) => setData('details', e.target.value)}
                                />
                                <InputError message={errors.details} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="price" value="Preço" />
                                    <TextInput
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="mt-1 block w-full"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                    />
                                    <InputError message={errors.price} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="order" value="Ordem" />
                                    <TextInput
                                        id="order"
                                        type="number"
                                        className="mt-1 block w-full"
                                        value={data.order}
                                        onChange={(e) => setData('order', e.target.value)}
                                    />
                                    <InputError message={errors.order} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="url" value="URL Externa" />
                                <TextInput
                                    id="url"
                                    type="url"
                                    className="mt-1 block w-full"
                                    value={data.url}
                                    onChange={(e) => setData('url', e.target.value)}
                                    placeholder="https://exemplo.com"
                                />
                                <InputError message={errors.url} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="status" value="Status *" />
                                <select
                                    id="status"
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    required
                                >
                                    <option value="draft">Rascunho</option>
                                    <option value="published">Publicado</option>
                                    <option value="archived">Arquivado</option>
                                </select>
                                <InputError message={errors.status} className="mt-2" />
                            </div>

                            <div className="flex items-center">
                                <input
                                    id="is_featured"
                                    type="checkbox"
                                    className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                    checked={data.is_featured}
                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                />
                                <InputLabel htmlFor="is_featured" value="Produto em Destaque" className="ml-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="main_image" value="Nova Imagem Principal (opcional)" />
                                
                                {product.main_image && !imagePreview && (
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-600 mb-2">Imagem atual:</p>
                                        <img src={`/storage/${product.main_image}`} alt="Atual" className="max-w-xs h-48 object-cover rounded-lg border-2 border-gray-200" />
                                    </div>
                                )}

                                <input
                                    id="main_image"
                                    type="file"
                                    className="mt-1 block w-full"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                                <InputError message={errors.main_image} className="mt-2" />
                                
                                {imagePreview && (
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-600 mb-2">Nova imagem (preview):</p>
                                        <img src={imagePreview} alt="Preview" className="max-w-xs h-48 object-cover rounded-lg border-2 border-green-200" />
                                    </div>
                                )}
                                
                                <p className="mt-1 text-sm text-gray-500">Deixe em branco para manter a imagem atual. Tamanho máximo: 2MB</p>
                            </div>

                            <div className="flex items-center justify-between pt-4">
                                <Link
                                    href={route('admin.products.index')}
                                    className="text-gray-600 hover:text-gray-900"
                                >
                                    Cancelar
                                </Link>
                                <PrimaryButton disabled={processing} className="flex items-center">
                                    {processing && <LoadingSpinner size="sm" className="mr-2" />}
                                    {processing ? 'Atualizando...' : 'Atualizar Produto'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
        </>
    );
}
