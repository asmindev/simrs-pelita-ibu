<?php

namespace App\Support;

use App\Models\HospitalSetting;
use App\Models\User;
use Illuminate\Support\Facades\Cache;

final class ThemeResolver
{
    /**
     * Resolve the effective theme for a user (or guest).
     *
     * @return array{
     *     preset: string|null,
     *     light: array<string, string>,
     *     dark: array<string, string>
     * }
     */
    public static function resolve(?User $user = null): array
    {
        $global = self::globalTheme();

        if ($user !== null && $user->theme_preset !== null) {
            $preset = $user->theme_preset;
            $overrides = $user->theme_overrides ?? [];
        } else {
            $preset = $global['preset'];
            $overrides = $global['overrides'];
        }

        return [
            'preset' => $preset,
            'light' => self::variables('light', $preset, $overrides),
            'dark' => self::variables('dark', $preset, $overrides),
        ];
    }

    /**
     * Preset metadata for the settings UI.
     *
     * @return array<int, array{
     *     key: string,
     *     label: string,
     *     light: array<string, string>,
     *     dark: array<string, string>
     * }>
     */
    public static function presets(): array
    {
        return collect(config('theme.presets'))
            ->map(fn (array $preset, string $key): array => [
                'key' => $key,
                'label' => __($preset['label']),
                'light' => self::variables('light', $key, []),
                'dark' => self::variables('dark', $key, []),
            ])
            ->values()
            ->all();
    }

    /**
     * Build CSS variable declarations for the resolved theme.
     *
     * @param  array{preset: string|null, light: array<string, string>, dark: array<string, string>}  $theme
     */
    public static function toCss(array $theme): string
    {
        $rules = [];

        foreach (['light' => ':root:root', 'dark' => '.dark.dark'] as $mode => $selector) {
            if ($theme[$mode] === []) {
                continue;
            }

            $declarations = collect($theme[$mode])
                ->map(fn (string $value, string $property): string => "{$property}: {$value};")
                ->implode(' ');

            $rules[] = "{$selector} { {$declarations} }";
        }

        return implode("\n", $rules);
    }

    public static function forgetGlobalCache(): void
    {
        Cache::forget(config('theme.cache.key'));
    }

    /**
     * Derivation constants for the client-side custom color preview.
     *
     * @return array{
     *     contrastCandidates: array<int, string>,
     *     surface: string,
     *     destructive: array{light: string, dark: string}
     * }
     */
    public static function frontendConfig(): array
    {
        return [
            'contrastCandidates' => config('theme.contrast.candidates'),
            'surface' => config('theme.derivation.surface'),
            'destructive' => config('theme.derivation.destructive'),
        ];
    }

    /**
     * @return array{preset: string|null, overrides: array<string, mixed>}
     */
    private static function globalTheme(): array
    {
        return Cache::remember(
            config('theme.cache.key'),
            config('theme.cache.ttl'),
            function (): array {
                $setting = HospitalSetting::instance();

                return [
                    'preset' => $setting->theme_preset,
                    'overrides' => $setting->theme_overrides ?? [],
                ];
            },
        );
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, string>
     */
    private static function variables(
        string $mode,
        ?string $preset,
        array $overrides,
    ): array {
        $presetTokens = ($preset === null
            ? null
            : config("theme.presets.{$preset}.{$mode}"))
            ?? config("theme.presets.klinis.{$mode}")
            ?? [];

        $overrideTokens = is_array($overrides[$mode] ?? null)
            ? $overrides[$mode]
            : [];

        $allowedTokens = config('theme.tokens');

        $overrideTokens = array_filter(
            array_intersect_key($overrideTokens, $allowedTokens),
            fn (mixed $value): bool => $value !== null,
        );

        $tokens = array_replace($presetTokens, $overrideTokens);

        $variables = [];

        if (isset($tokens['radius'])) {
            $radius = (int) $tokens['radius'];

            if ($radius >= $allowedTokens['radius']['min'] && $radius <= $allowedTokens['radius']['max']) {
                $variables['--radius'] = "{$radius}px";
            }
        }

        $primary = self::colorToken($tokens, 'primary')
            ?? self::colorToken($presetTokens, 'primary');
        $accent = self::colorToken($tokens, 'accent')
            ?? self::colorToken($presetTokens, 'accent');
        $background = self::colorToken($tokens, 'background')
            ?? self::colorToken($presetTokens, 'background');

        if ($primary === null || $accent === null || $background === null) {
            return $variables;
        }

        $isDark = $mode === 'dark';
        $foreground = self::bestContrast($background);
        $primaryForeground = self::bestContrast($primary);
        $accentForeground = self::bestContrast($accent);
        $destructive = config("theme.derivation.destructive.{$mode}");
        $destructiveForeground = self::bestContrast($destructive);
        $surface = config('theme.derivation.surface');

        $card = self::mix($background, $isDark ? 90 : 55, $surface);
        $popover = self::mix($background, $isDark ? 86 : 35, $surface);
        $sidebar = self::mix($background, $isDark ? 93 : 45, $surface);
        $muted = self::mix($background, $isDark ? 76 : 93, $foreground);
        $border = self::mix($background, $isDark ? 82 : 86, $foreground);

        return [
            ...$variables,
            '--background' => $background,
            '--foreground' => $foreground,
            '--card' => $card,
            '--card-foreground' => $foreground,
            '--popover' => $popover,
            '--popover-foreground' => $foreground,
            '--primary' => $primary,
            '--primary-foreground' => $primaryForeground,
            '--secondary' => self::mix($accent, 70, $background),
            '--secondary-foreground' => $accentForeground,
            '--muted' => $muted,
            '--muted-foreground' => self::mix($foreground, 65, $muted),
            '--accent' => $accent,
            '--accent-foreground' => $accentForeground,
            '--destructive' => $destructive,
            '--destructive-foreground' => $destructiveForeground,
            '--border' => $border,
            '--input' => $border,
            '--ring' => $primary,
            '--chart-1' => $primary,
            '--chart-2' => self::mix($primary, 70, $foreground),
            '--chart-3' => self::mix($primary, 55, $background),
            '--chart-4' => $destructive,
            '--chart-5' => self::mix($accent, 60, $foreground),
            '--sidebar' => $sidebar,
            '--sidebar-foreground' => $foreground,
            '--sidebar-primary' => $primary,
            '--sidebar-primary-foreground' => $primaryForeground,
            '--sidebar-accent' => self::mix($accent, 75, $background),
            '--sidebar-accent-foreground' => $accentForeground,
            '--sidebar-border' => $border,
            '--sidebar-ring' => $primary,
        ];
    }

    /**
     * @param  array<string, mixed>  $tokens
     */
    private static function colorToken(array $tokens, string $token): ?string
    {
        $value = $tokens[$token] ?? null;

        return is_string($value) && preg_match('/^#[0-9a-fA-F]{6}$/', $value)
            ? $value
            : null;
    }

    private static function mix(string $base, int $basePercentage, string $mix): string
    {
        $mixPercentage = 100 - $basePercentage;

        return "color-mix(in oklch, {$base} {$basePercentage}%, {$mix} {$mixPercentage}%)";
    }

    public static function passesContrast(string $color): bool
    {
        $minimum = (float) config('theme.contrast.minimum', 4.5);
        $best = 0.0;

        foreach (config('theme.contrast.candidates') as $candidate) {
            $best = max($best, self::contrastRatio($color, $candidate));
        }

        return $best >= $minimum;
    }

    private static function bestContrast(string $color): string
    {
        $best = '#ffffff';
        $bestRatio = 0.0;

        foreach (config('theme.contrast.candidates') as $candidate) {
            $ratio = self::contrastRatio($color, $candidate);

            if ($ratio > $bestRatio) {
                $best = $candidate;
                $bestRatio = $ratio;
            }
        }

        return $best;
    }

    public static function contrastRatio(string $first, string $second): float
    {
        $firstLuminance = self::luminance($first);
        $secondLuminance = self::luminance($second);

        $lightest = max($firstLuminance, $secondLuminance);
        $darkest = min($firstLuminance, $secondLuminance);

        return ($lightest + 0.05) / ($darkest + 0.05);
    }

    private static function luminance(string $color): float
    {
        $hex = ltrim($color, '#');

        $channels = [
            hexdec(substr($hex, 0, 2)) / 255,
            hexdec(substr($hex, 2, 2)) / 255,
            hexdec(substr($hex, 4, 2)) / 255,
        ];

        $linear = array_map(
            fn (float $channel): float => $channel <= 0.04045
                ? $channel / 12.92
                : (($channel + 0.055) / 1.055) ** 2.4,
            $channels,
        );

        return 0.2126 * $linear[0] + 0.7152 * $linear[1] + 0.0722 * $linear[2];
    }
}
