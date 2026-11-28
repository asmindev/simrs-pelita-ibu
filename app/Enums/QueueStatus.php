<?php

namespace App\Enums;

enum QueueStatus: string
{
    case Waiting = 'waiting';
    case Calling = 'calling';
    case Serving = 'serving';
    case Completed = 'completed';
    case Skipped = 'skipped';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Waiting => __('enums.queue_status.waiting'),
            self::Calling => __('enums.queue_status.calling'),
            self::Serving => __('enums.queue_status.serving'),
            self::Completed => __('enums.queue_status.completed'),
            self::Skipped => __('enums.queue_status.skipped'),
            self::Cancelled => __('enums.queue_status.cancelled'),
        };
    }
}
