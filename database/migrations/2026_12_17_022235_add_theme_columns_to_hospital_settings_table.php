<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('hospital_settings', function (Blueprint $table) {
            $table->string('theme_preset')->default('klinis')->after('favicon_path');
            $table->json('theme_overrides')->nullable()->after('theme_preset');
        });

        DB::table('hospital_settings')
            ->whereNull('theme_preset')
            ->update(['theme_preset' => 'klinis']);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('hospital_settings', function (Blueprint $table) {
            $table->dropColumn(['theme_preset', 'theme_overrides']);
        });
    }
};
