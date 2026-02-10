<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'category_id' => 1,
                'name' => 'Portal Corporativo',
                'slug' => 'portal-corporativo',
                'description' => 'Sistema completo de gestão empresarial com dashboard interativo',
                'details' => 'Desenvolvido com Laravel e React, incluindo gerenciamento de usuários, relatórios e integrações com APIs externas.',
                'price' => 15000.00,
                'status' => 'published',
                'is_featured' => true,
                'order' => 1,
            ],
            [
                'category_id' => 1,
                'name' => 'Site Institucional Premium',
                'slug' => 'site-institucional-premium',
                'description' => 'Website moderno e responsivo para empresas',
                'details' => 'Design clean, otimizado para SEO, com CMS personalizado para fácil gerenciamento de conteúdo.',
                'price' => 8000.00,
                'status' => 'published',
                'is_featured' => true,
                'order' => 2,
            ],
            [
                'category_id' => 2,
                'name' => 'Identidade Visual Completa',
                'slug' => 'identidade-visual-completa',
                'description' => 'Logo, cartão de visitas, papel timbrado e manual da marca',
                'details' => 'Desenvolvimento completo de identidade visual, incluindo todas as aplicações e guia de uso da marca.',
                'price' => 3500.00,
                'status' => 'published',
                'order' => 3,
            ],
            [
                'category_id' => 3,
                'name' => 'App de Delivery',
                'slug' => 'app-de-delivery',
                'description' => 'Aplicativo completo para delivery de alimentos',
                'details' => 'App nativo para iOS e Android com painel administrativo web, sistema de pagamento e rastreamento em tempo real.',
                'price' => 25000.00,
                'status' => 'published',
                'is_featured' => true,
                'order' => 4,
            ],
            [
                'category_id' => 4,
                'name' => 'Loja Virtual Fashion',
                'slug' => 'loja-virtual-fashion',
                'description' => 'E-commerce completo para moda e acessórios',
                'details' => 'Plataforma de vendas online com carrinho, checkout, gestão de estoque e integração com meios de pagamento.',
                'price' => 12000.00,
                'status' => 'published',
                'order' => 5,
            ],
            [
                'category_id' => 4,
                'name' => 'Marketplace Multi-vendedor',
                'slug' => 'marketplace-multi-vendedor',
                'description' => 'Plataforma para múltiplos vendedores',
                'details' => 'Sistema completo com dashboard para vendedores, comissões automáticas e gestão de pedidos.',
                'price' => 35000.00,
                'status' => 'published',
                'is_featured' => true,
                'order' => 6,
            ],
            [
                'category_id' => 5,
                'name' => 'Campanha Redes Sociais',
                'slug' => 'campanha-redes-sociais',
                'description' => 'Gestão completa de redes sociais por 3 meses',
                'details' => 'Criação de conteúdo, design de posts, stories, gerenciamento e relatórios de performance.',
                'price' => 4500.00,
                'status' => 'published',
                'order' => 7,
            ],
            [
                'category_id' => 1,
                'name' => 'Landing Page Conversão',
                'slug' => 'landing-page-conversao',
                'description' => 'Página otimizada para captura de leads',
                'details' => 'Design focado em conversão com formulários integrados e análise de performance.',
                'price' => 2500.00,
                'status' => 'published',
                'order' => 8,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
