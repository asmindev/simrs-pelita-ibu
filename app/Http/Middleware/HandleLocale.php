<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleLocale
{
    /**
     * Supported application locales.
     *
     * @var list<string>
     */
    public const array SUPPORTED_LOCALES = ['id', 'en'];

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $cookieLocale = $request->cookie('locale');
        $defaultLocale = config('app.locale', 'id');

        $locale = is_string($cookieLocale) && in_array($cookieLocale, self::SUPPORTED_LOCALES, true)
            ? $cookieLocale
            : (is_string($defaultLocale) && in_array($defaultLocale, self::SUPPORTED_LOCALES, true)
                ? $defaultLocale
                : 'id');

        App::setLocale($locale);
        View::share('locale', $locale);

        return $next($request);
    }
}
