use App\Http\Controllers\RaschModelController;
use Illuminate\Support\Facades\Route;

Route::post('/rasch-model/excel-import', [RaschModelController::class, 'import']);
