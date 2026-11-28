<?php

namespace App\Enums;

enum StockLocationUsage: string
{
    case Internal = 'internal';
    case Supplier = 'supplier';
    case Customer = 'customer';
    case Inventory = 'inventory';

    public function label(): string
    {
        return match ($this) {
            self::Internal => __('enums.stock_location_usage.internal'),
            self::Supplier => __('enums.stock_location_usage.supplier'),
            self::Customer => __('enums.stock_location_usage.customer'),
            self::Inventory => __('enums.stock_location_usage.inventory'),
        };
    }
}
