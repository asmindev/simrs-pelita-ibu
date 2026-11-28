<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductCategoryRequest;
use App\Http\Requests\UpdateProductCategoryRequest;
use App\Models\ProductCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class ProductCategoryController extends Controller
{
    public function store(StoreProductCategoryRequest $request): RedirectResponse
    {
        ProductCategory::create($request->validated());

        return back()->with('success', __('master_data.product_categories.created'));
    }

    public function update(UpdateProductCategoryRequest $request, ProductCategory $productCategory): RedirectResponse
    {
        $productCategory->update($request->validated());

        return back()->with('success', __('master_data.product_categories.updated'));
    }

    public function destroy(ProductCategory $productCategory): RedirectResponse
    {
        Gate::authorize('delete', $productCategory);

        if ($productCategory->products()->exists()) {
            return back()->with('error', __('master_data.product_categories.has_products'));
        }

        $productCategory->delete();

        return back()->with('success', __('master_data.product_categories.deleted'));
    }
}
