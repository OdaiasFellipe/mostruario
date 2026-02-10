export const validateProductForm = (data) => {
    const errors = {};

    // Nome
    if (!data.name || data.name.trim() === '') {
        errors.name = 'O nome do produto é obrigatório';
    } else if (data.name.length < 3) {
        errors.name = 'O nome deve ter no mínimo 3 caracteres';
    } else if (data.name.length > 255) {
        errors.name = 'O nome deve ter no máximo 255 caracteres';
    }

    // Categoria
    if (!data.category_id) {
        errors.category_id = 'Selecione uma categoria';
    }

    // Descrição
    if (!data.description || data.description.trim() === '') {
        errors.description = 'A descrição é obrigatória';
    } else if (data.description.length < 10) {
        errors.description = 'A descrição deve ter no mínimo 10 caracteres';
    }

    // Preço (opcional, mas se informado deve ser válido)
    if (data.price && data.price !== '') {
        const price = parseFloat(data.price);
        if (isNaN(price) || price < 0) {
            errors.price = 'Preço inválido';
        } else if (price > 999999.99) {
            errors.price = 'Preço máximo: R$ 999.999,99';
        }
    }

    // URL (opcional, mas se informado deve ser válido)
    if (data.url && data.url !== '') {
        const urlPattern = /^https?:\/\/.+\..+/;
        if (!urlPattern.test(data.url)) {
            errors.url = 'URL inválida. Use http:// ou https://';
        }
    }

    // Status
    if (!data.status) {
        errors.status = 'Selecione um status';
    } else if (!['published', 'draft', 'archived'].includes(data.status)) {
        errors.status = 'Status inválido';
    }

    // Ordem
    if (data.order !== undefined && data.order !== '') {
        const order = parseInt(data.order);
        if (isNaN(order) || order < 0) {
            errors.order = 'Ordem deve ser um número positivo';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

export const validateCategoryForm = (data) => {
    const errors = {};

    // Nome
    if (!data.name || data.name.trim() === '') {
        errors.name = 'O nome da categoria é obrigatório';
    } else if (data.name.length < 3) {
        errors.name = 'O nome deve ter no mínimo 3 caracteres';
    } else if (data.name.length > 100) {
        errors.name = 'O nome deve ter no máximo 100 caracteres';
    }

    // Descrição (opcional)
    if (data.description && data.description.length > 500) {
        errors.description = 'A descrição deve ter no máximo 500 caracteres';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

export const validateImageFile = (file) => {
    const errors = [];
    
    if (!file) {
        return { isValid: true, errors: [] };
    }

    // Tipo
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
        errors.push('Formato inválido. Use: JPG, PNG, GIF ou WebP');
    }

    // Tamanho (2MB)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
        errors.push('A imagem deve ter no máximo 2MB');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

export const validateSearchQuery = (query) => {
    if (!query || query.trim() === '') {
        return { isValid: false, error: 'Digite algo para buscar' };
    }
    
    if (query.length < 2) {
        return { isValid: false, error: 'Digite no mínimo 2 caracteres' };
    }

    if (query.length > 100) {
        return { isValid: false, error: 'Busca muito longa (máx: 100 caracteres)' };
    }

    return { isValid: true, error: null };
};
