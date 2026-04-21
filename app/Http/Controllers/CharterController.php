<?php

namespace App\Http\Controllers;

use App\Services\CharterService;
use Illuminate\Http\JsonResponse;
use Illuminate\View\View;

class CharterController extends Controller
{
    protected CharterService $charterService;

    public function __construct(CharterService $charterService)
    {
        $this->charterService = $charterService;
    }

    /**
     * Display the main charter page
     */
    public function index(): View
    {
        return view('charter.index');
    }

    /**
     * Get all services as JSON
     */
    public function getServices(): JsonResponse
    {
        return response()->json($this->charterService->getAllServices());
    }

    /**
     * Get a specific service by ID
     */
    public function getService(string $id): JsonResponse
    {
        $service = $this->charterService->getServiceById($id);
        
        if (!$service) {
            return response()->json(['error' => 'Service not found'], 404);
        }

        return response()->json($service);
    }

    /**
     * Get mandate content by key
     */
    public function getMandate(string $key): JsonResponse
    {
        $mandate = $this->charterService->getMandateById($key);
        
        if (!$mandate) {
            return response()->json(['error' => 'Mandate content not found'], 404);
        }

        return response()->json($mandate);
    }
}
