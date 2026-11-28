<?php

namespace App\Enums;

enum StockMoveType: string
{
    case In = 'in';
    case Out = 'out';
    case Transfer = 'transfer';
    case Dispensing = 'dispensing';
    case Adjustment = 'adjustment';
    case Opname = 'opname';
    case Return = 'return';

    public function label(): string
    {
        return match ($this) {
            self::In => __('enums.stock_move_type.in'),
            self::Out => __('enums.stock_move_type.out'),
            self::Transfer => __('enums.stock_move_type.transfer'),
            self::Dispensing => __('enums.stock_move_type.dispensing'),
            self::Adjustment => __('enums.stock_move_type.adjustment'),
            self::Opname => __('enums.stock_move_type.opname'),
            self::Return => __('enums.stock_move_type.return'),
        };
    }

    public function referencePrefix(): string
    {
        return match ($this) {
            self::In => 'WH/IN',
            self::Out, self::Dispensing => 'WH/OUT',
            self::Transfer => 'WH/INT',
            self::Adjustment, self::Opname => 'WH/ADJ',
            self::Return => 'WH/RET',
        };
    }
}
