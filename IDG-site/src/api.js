/**
 * API Utility Module - Centralized HTTP request handling
 * 
 * This module provides standardized functions for communicating with the backend server.
 * It handles common HTTP operations (GET, POST, PATCH, DELETE) with consistent
 * error handling and response parsing.
 * 
 * Configuration:
 * - API_BASE: Server URL (defaults to localhost:5050)
 * - Supports environment variable override via VITE_API_URL
 */

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";

/**
 * Response Body Parser
 * 
 * Safely parses HTTP response bodies, handling both JSON and text responses.
 * Tolerates empty responses and gracefully falls back to text for non-JSON content.
 * 
 * @param {Response} res - Fetch API response object
 * @returns {Object|string|null} Parsed response data or null if empty
 */
async function parseBody(res) {
    // tolerate empty body or non-JSON body
    const text = await res.text();
    if (!text) return null;
    try {return JSON.parse(text); } catch {return text; }
}

/**
 * GET Request Handler
 * 
 * Performs HTTP GET requests to the specified endpoint.
 * Automatically prepends the API base URL and handles response parsing.
 * 
 * @param {string} path - API endpoint path (e.g., "/tool" or "/tool/123")
 * @returns {Promise<Object|string>} Parsed response data
 * @throws {Error} If the request fails or returns non-2xx status
 */
export async function apiGet(path) {
    const res = await fetch(`${API_BASE}${path}`);
    if(!res.ok) throw new Error(await res.text());
    return parseBody(res);
}

/**
 * Generic HTTP Request Handler
 * 
 * Handles POST, PATCH, PUT, and DELETE requests with automatic body serialization.
 * Only includes request body for methods that support it (not GET/DELETE).
 * 
 * @param {string} path - API endpoint path
 * @param {string} method - HTTP method (GET, POST, PATCH, PUT, DELETE)
 * @param {Object} body - Request payload (optional, serialized to JSON)
 * @returns {Promise<Object|string>} Parsed response data
 * @throws {Error} If the request fails or returns non-2xx status
 */
export async function apiSend(path, method, body) {
    const config = {
        method, 
        headers: {"Content-Type": "application/json" }
    };
    
    // Only add body for methods that support it
    if (method !== 'DELETE' && method !== 'GET' && body !== undefined) {
        config.body = JSON.stringify(body);
    }
    
    const res = await fetch(`${API_BASE}${path}`, config);
    if (!res.ok) throw new Error(await res.text());
    return parseBody(res);
}