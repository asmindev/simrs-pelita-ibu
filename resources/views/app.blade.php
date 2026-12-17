<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on the resolved theme --}}
        @php
            $resolvedTheme = $theme ?? \App\Support\ThemeResolver::resolve();
        @endphp
        <style>
            html {
                background-color: {{ $resolvedTheme['light']['--background'] ?? 'oklch(0.96 0.008 252)' }};
            }

            html.dark {
                background-color: {{ $resolvedTheme['dark']['--background'] ?? 'oklch(0.14 0.022 256)' }};
            }
        </style>

        @php
            $hospitalSetting = \App\Models\HospitalSetting::instance();
            $faviconUrl = $hospitalSetting->favicon_url ?: '/favicon.ico';
        @endphp

        <link rel="icon" href="{{ $faviconUrl }}" sizes="any">
        <link rel="icon" href="{{ $faviconUrl }}" type="image/svg+xml">
        <link rel="apple-touch-icon" href="{{ $hospitalSetting->logo_url ?: '/apple-touch-icon.png' }}">

        @fonts

        @routes
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <style id="app-theme">{!! \App\Support\ThemeResolver::toCss($resolvedTheme) !!}</style>
        <x-inertia::head>
            <title>{{ $hospitalSetting->app_name ?: config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
