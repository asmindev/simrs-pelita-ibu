<?php

namespace App\Http\Middleware;

use App\Support\ThemeResolver;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleAppearance
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        View::share(
            'appearance',
            $user?->appearance ?? $request->cookie('appearance') ?? 'system',
        );

        View::share('theme', ThemeResolver::resolve($user));

        return $next($request);
    }
}
