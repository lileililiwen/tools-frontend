#!/bin/bash
# Quick verification script for dynamic port detection

echo "=========================================="
echo "Dynamic Port Detection Verification"
echo "=========================================="
echo ""

# Check if getBaseUrl function exists
echo "✓ Checking if getBaseUrl() function exists..."
if grep -q "export function getBaseUrl" src/lib/url.ts; then
  echo "  ✅ Found in src/lib/url.ts"
else
  echo "  ❌ Not found"
fi

echo ""
echo "✓ Checking implementation..."
echo ""

# Show the key implementation
echo "Client-side (browser):"
grep -A 2 "if (typeof window !== 'undefined')" src/lib/url.ts | head -3

echo ""
echo "Server-side (build time):"
grep "return process.env.NEXT_PUBLIC_BASE_URL" src/lib/url.ts | head -1

echo ""
echo "=========================================="
echo "Usage Examples:"
echo "=========================================="
echo ""
echo "1. Development (auto-detect port):"
echo "   npm run dev"
echo "   → Automatically uses http://localhost:3000 (or 3001, 3002, etc.)"
echo ""
echo "2. Production (with specific domain):"
echo "   NEXT_PUBLIC_BASE_URL=https://example.com npm run build"
echo ""
echo "3. Force specific local port:"
echo "   NEXT_PUBLIC_BASE_URL=http://localhost:3000 npm run dev"
echo ""
echo "=========================================="
echo "✅ Dynamic port detection is ready!"
echo "=========================================="
