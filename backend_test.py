#!/usr/bin/env python3
"""
Backend API Testing Suite
Tests all backend endpoints according to contracts.md and test_result.md requirements
"""

import requests
import json
import time
import sys
from typing import Dict, Any, List

# Get backend URL from environment
BACKEND_URL = "https://store-blueprint.preview.emergentagent.com/api"

def test_hello_world():
    """Test GET /api/ endpoint"""
    print("Testing Hello World endpoint...")
    try:
        response = requests.get(f"{BACKEND_URL}/")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                print("✅ Hello World endpoint working correctly")
                return True
            else:
                print(f"❌ Unexpected response: {data}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing hello world: {e}")
        return False

def test_startup_seed():
    """Test that startup seed has created at least 24 products"""
    print("\nTesting startup seed (24+ products)...")
    max_retries = 10
    retry_delay = 1
    
    for attempt in range(max_retries):
        try:
            response = requests.get(f"{BACKEND_URL}/products")
            if response.status_code == 200:
                data = response.json()
                total = data.get("total", 0)
                print(f"Attempt {attempt + 1}: Found {total} products")
                
                if total >= 24:
                    print(f"✅ Startup seed successful: {total} products found")
                    return True
                elif attempt < max_retries - 1:
                    print(f"Waiting {retry_delay}s for seed to complete...")
                    time.sleep(retry_delay)
                else:
                    print(f"❌ Insufficient products after {max_retries} attempts: {total}")
                    return False
            else:
                print(f"❌ Failed to get products: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Error checking seed: {e}")
            if attempt < max_retries - 1:
                time.sleep(retry_delay)
            else:
                return False
    
    return False

def test_categories():
    """Test GET /api/categories endpoint"""
    print("\nTesting categories endpoint...")
    try:
        response = requests.get(f"{BACKEND_URL}/categories")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            categories = data.get("categories", [])
            expected_categories = {"Electronics", "Apparel", "Home & Decor"}
            found_categories = set(categories)
            
            if expected_categories.issubset(found_categories):
                print(f"✅ Categories endpoint working: {categories}")
                return True
            else:
                print(f"❌ Missing categories. Expected: {expected_categories}, Found: {found_categories}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing categories: {e}")
        return False

def test_products_default():
    """Test GET /api/products default (should return 24+ items)"""
    print("\nTesting products default endpoint...")
    try:
        response = requests.get(f"{BACKEND_URL}/products")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            items = data.get("items", [])
            total = data.get("total", 0)
            print(f"Items returned: {len(items)}, Total: {total}")
            
            if total >= 24:
                print(f"✅ Products default endpoint working: {len(items)} items, {total} total")
                return True, data
            else:
                print(f"❌ Insufficient products: {total}")
                return False, None
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False, None
    except Exception as e:
        print(f"❌ Error testing products default: {e}")
        return False, None

def test_products_category_filter():
    """Test GET /api/products with category=Electronics"""
    print("\nTesting products category filter...")
    try:
        response = requests.get(f"{BACKEND_URL}/products?category=Electronics")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            items = data.get("items", [])
            print(f"Electronics items: {len(items)}")
            
            # Check all items are Electronics
            all_electronics = all(item.get("category") == "Electronics" for item in items)
            if all_electronics and len(items) > 0:
                print(f"✅ Category filter working: {len(items)} Electronics items")
                return True
            else:
                print(f"❌ Category filter failed. All Electronics: {all_electronics}, Count: {len(items)}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing category filter: {e}")
        return False

def test_products_search():
    """Test GET /api/products with q=watch (case-insensitive search)"""
    print("\nTesting products search...")
    try:
        response = requests.get(f"{BACKEND_URL}/products?q=watch")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            items = data.get("items", [])
            print(f"Search results for 'watch': {len(items)} items")
            
            # Check if any items contain 'watch' (case-insensitive)
            if len(items) > 0:
                for item in items:
                    name = item.get("name", "").lower()
                    desc = item.get("description", "").lower()
                    print(f"Found: {item.get('name')}")
                    if "watch" in name or "watch" in desc:
                        print(f"✅ Search working: found items containing 'watch'")
                        return True
                print("❌ No items contain 'watch' in name or description")
                return False
            else:
                print("❌ No search results found")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing search: {e}")
        return False

def test_products_price_filter():
    """Test GET /api/products with min_price=0&max_price=200"""
    print("\nTesting products price filter...")
    try:
        response = requests.get(f"{BACKEND_URL}/products?min_price=0&max_price=200")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            items = data.get("items", [])
            print(f"Price filtered items (0-200): {len(items)}")
            
            # Check all items are within price range
            all_in_range = all(0 <= item.get("price", 0) <= 200 for item in items)
            if all_in_range and len(items) > 0:
                prices = [item.get("price") for item in items]
                print(f"✅ Price filter working: {len(items)} items, price range: {min(prices)}-{max(prices)}")
                return True
            else:
                print(f"❌ Price filter failed. All in range: {all_in_range}, Count: {len(items)}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing price filter: {e}")
        return False

def test_products_pagination():
    """Test GET /api/products with limit=5&offset=5"""
    print("\nTesting products pagination...")
    try:
        # Get first page
        response1 = requests.get(f"{BACKEND_URL}/products?limit=5&offset=0")
        response2 = requests.get(f"{BACKEND_URL}/products?limit=5&offset=5")
        
        if response1.status_code == 200 and response2.status_code == 200:
            data1 = response1.json()
            data2 = response2.json()
            items1 = data1.get("items", [])
            items2 = data2.get("items", [])
            
            print(f"Page 1: {len(items1)} items, Page 2: {len(items2)} items")
            
            # Check pagination works
            if len(items2) == 5:
                # Check items are different
                ids1 = {item.get("id") for item in items1}
                ids2 = {item.get("id") for item in items2}
                if ids1.isdisjoint(ids2):
                    print(f"✅ Pagination working: different items on each page")
                    return True
                else:
                    print(f"❌ Pagination failed: overlapping items")
                    return False
            else:
                print(f"❌ Pagination failed: expected 5 items on page 2, got {len(items2)}")
                return False
        else:
            print(f"❌ Pagination test failed: status codes {response1.status_code}, {response2.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing pagination: {e}")
        return False

def test_product_detail(product_id: str):
    """Test GET /api/products/{id}"""
    print(f"\nTesting product detail for ID: {product_id}")
    try:
        response = requests.get(f"{BACKEND_URL}/products/{product_id}")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Product: {data.get('name')} - {data.get('category')}")
            
            # Verify required fields
            required_fields = ["id", "name", "category", "price", "rating", "images", "description"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields and data.get("id") == product_id:
                print(f"✅ Product detail working: all fields present")
                return True
            else:
                print(f"❌ Product detail failed: missing fields {missing_fields}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing product detail: {e}")
        return False

def test_contact_valid():
    """Test POST /api/contact with valid payload"""
    print("\nTesting contact endpoint with valid data...")
    try:
        payload = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "message": "I'm interested in your Electronics products. Could you provide more information about warranty and shipping options?"
        }
        
        response = requests.post(f"{BACKEND_URL}/contact", json=payload)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 201:
            data = response.json()
            # Check persisted fields
            required_fields = ["id", "name", "email", "message", "timestamp"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                print(f"✅ Contact endpoint working: message saved with ID {data.get('id')}")
                return True
            else:
                print(f"❌ Contact failed: missing fields {missing_fields}")
                return False
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing contact: {e}")
        return False

def test_contact_invalid_email():
    """Test POST /api/contact with invalid email (should return 422)"""
    print("\nTesting contact endpoint with invalid email...")
    try:
        payload = {
            "name": "Jane Doe",
            "email": "invalid-email",
            "message": "This should fail validation"
        }
        
        response = requests.post(f"{BACKEND_URL}/contact", json=payload)
        print(f"Status: {response.status_code}")
        
        if response.status_code == 422:
            print(f"✅ Email validation working: correctly rejected invalid email")
            return True
        else:
            print(f"❌ Email validation failed: expected 422, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing invalid email: {e}")
        return False

def test_product_not_found():
    """Test GET /api/products/{id} with non-existent ID (should return 404)"""
    print("\nTesting product not found...")
    try:
        fake_id = "non-existent-product-id-12345"
        response = requests.get(f"{BACKEND_URL}/products/{fake_id}")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 404:
            print(f"✅ Product not found handling working: correctly returned 404")
            return True
        else:
            print(f"❌ Product not found failed: expected 404, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing product not found: {e}")
        return False

def main():
    """Run all backend tests"""
    print("=" * 60)
    print("BACKEND API TESTING SUITE")
    print("=" * 60)
    print(f"Testing backend at: {BACKEND_URL}")
    print()
    
    results = {}
    
    # Test 1: Hello World
    results["hello_world"] = test_hello_world()
    
    # Test 2: Startup seed
    results["startup_seed"] = test_startup_seed()
    
    # Test 3: Categories
    results["categories"] = test_categories()
    
    # Test 4: Products default
    products_success, products_data = test_products_default()
    results["products_default"] = products_success
    
    # Test 5: Products category filter
    results["products_category"] = test_products_category_filter()
    
    # Test 6: Products search
    results["products_search"] = test_products_search()
    
    # Test 7: Products price filter
    results["products_price"] = test_products_price_filter()
    
    # Test 8: Products pagination
    results["products_pagination"] = test_products_pagination()
    
    # Test 9: Product detail (use first product from default list)
    if products_success and products_data:
        items = products_data.get("items", [])
        if items:
            first_product_id = items[0].get("id")
            results["product_detail"] = test_product_detail(first_product_id)
        else:
            results["product_detail"] = False
    else:
        results["product_detail"] = False
    
    # Test 10: Contact valid
    results["contact_valid"] = test_contact_valid()
    
    # Test 11: Contact invalid email
    results["contact_invalid"] = test_contact_invalid_email()
    
    # Test 12: Product not found
    results["product_not_found"] = test_product_not_found()
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST RESULTS SUMMARY")
    print("=" * 60)
    
    passed = sum(1 for result in results.values() if result)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name:<20}: {status}")
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend tests passed!")
        return True
    else:
        print("⚠️  Some backend tests failed")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)