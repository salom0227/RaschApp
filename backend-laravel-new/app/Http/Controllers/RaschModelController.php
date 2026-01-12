<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use PhpOffice\PhpSpreadsheet\IOFactory;

class RaschModelController extends Controller
{
    public function import(Request $request)
    {
        if (!$request->hasFile('file')) {
            return response()->json(['error' => 'Fayl topilmadi'], 400);
        }

        $file = $request->file('file');
        $path = $file->getRealPath();

        $spreadsheet = IOFactory::load($path);
        $sheet = $spreadsheet->getActiveSheet();
        $rows = $sheet->toArray();

        $students = [];
        $items = [];

        foreach ($rows as $index => $row) {
            if ($index == 0) continue; // headerni o‘tkaz

            $students[] = [
                'name' => $row[0] ?? 'No Name',
                'ability' => (float)($row[1] ?? 0),
                'z_score' => (float)($row[2] ?? 0),
                't_score' => (float)($row[3] ?? 0),
                'grade' => $row[4] ?? 'NC'
            ];

            $items[] = [
                'item' => $row[5] ?? 'Q?',
                'difficulty' => (float)($row[6] ?? 0),
                'correct_count' => (int)($row[7] ?? 0),
                'correct_percent' => (float)($row[8] ?? 0)
            ];
        }

        return response()->json([
            'students' => $students,
            'items' => $items
        ]);
    }
}
