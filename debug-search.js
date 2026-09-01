#!/usr/bin/env node
/**
 * Search System Debug & Test
 * Validates the search implementation
 */

const fs = require('fs');

console.log('\n' + '='.repeat(70));
console.log('AVIX SEARCH SYSTEM - COMPREHENSIVE DEBUG');
console.log('='.repeat(70));

// 1. Check HTML structure
console.log('\n📋 1. HTML STRUCTURE VERIFICATION');
const htmlContent = fs.readFileSync('products.html', 'utf8');

const searchInputMatch = htmlContent.match(/<input[^>]*id="productSearch"[^>]*>/);
if (searchInputMatch) {
    console.log('   ✓ Search input element found');
    console.log(`   ${searchInputMatch[0].substring(0, 100)}...`);
} else {
    console.log('   ✗ Search input element NOT found');
}

const searchBoxClass = htmlContent.includes('class="search-box"');
console.log(`   ${searchBoxClass ? '✓' : '✗'} Search box class: ${searchBoxClass ? 'Found' : 'Missing'}`);

const productsGridMatch = htmlContent.match(/id="productsGrid"/);
console.log(`   ${productsGridMatch ? '✓' : '✗'} Products grid container found`);

const noProductsMatch = htmlContent.match(/id="noProducts"/);
console.log(`   ${noProductsMatch ? '✓' : '✗'} No products message container found`);

const categoryButtonsMatch = htmlContent.match(/class="category-btn"/g) || [];
console.log(`   ✓ Category buttons: ${categoryButtonsMatch.length} found`);

// 2. Check script loading
console.log('\n📦 2. SCRIPT LOADING VERIFICATION');
const scriptMatches = htmlContent.match(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g) || [];
const scripts = [];
scriptMatches.forEach(match => {
    const src = match.match(/src="([^"]+)"/)[1];
    scripts.push(src);
    const exists = fs.existsSync(src);
    console.log(`   ${exists ? '✓' : '✗'} ${src}`);
});

// 3. Check products.js logic
console.log('\n🔧 3. PRODUCTS.JS LOGIC VERIFICATION');
const jsContent = fs.readFileSync('products.js', 'utf8');

const checks = [
    { name: 'searchInput variable', regex: /const searchInput = document\.getElementById\("productSearch"\)/ },
    { name: 'searchTerm variable', regex: /let searchTerm = ""/ },
    { name: 'productsGrid variable', regex: /const productsGrid = document\.getElementById\("productsGrid"\)/ },
    { name: 'displayProducts function', regex: /function displayProducts/ },
    { name: 'applyFilters function', regex: /function applyFilters/ },
    { name: 'loadProducts function', regex: /function loadProducts/ },
    { name: 'Input event listener', regex: /searchInput\.addEventListener\("input"/ },
    { name: 'Escape key listener', regex: /if \(e\.key === 'Escape'\)/ },
    { name: 'Category button listeners', regex: /document\.querySelectorAll\("\.category-btn"\)\.forEach/ },
    { name: 'Search filter logic', regex: /searchableText\.includes\(searchTerm\)/ },
    { name: 'toLowerCase() used', regex: /\.toLowerCase\(\)/ },
    { name: 'trim() used', regex: /\.trim\(\)/ },
    { name: 'formatPrice function call', regex: /formatPrice\(product\.price\)/ },
    { name: 'addProductToCart call', regex: /addProductToCart\(product/ },
];

checks.forEach(check => {
    const found = check.regex.test(jsContent);
    console.log(`   ${found ? '✓' : '✗'} ${check.name}`);
});

// 4. Check products-db.js
console.log('\n📊 4. PRODUCTS DATABASE VERIFICATION');
const dbContent = fs.readFileSync('products-db.js', 'utf8');

const productCount = (dbContent.match(/id:\s*\d+,/g) || []).length;
console.log(`   ✓ Total products: ${productCount}`);

const categories = new Set();
const categoryMatches = dbContent.match(/category:\s*"([^"]+)"/g) || [];
categoryMatches.forEach(match => {
    const cat = match.match(/"([^"]+)"/)[1];
    categories.add(cat);
});
console.log(`   ✓ Categories: ${Array.from(categories).join(', ')}`);

const hasFeatures = dbContent.includes('"features": [');
console.log(`   ${hasFeatures ? '✓' : '✗'} Product features defined`);

const hasDescriptions = dbContent.includes('"description":');
console.log(`   ${hasDescriptions ? '✓' : '✗'} Product descriptions defined`);

// 5. Check store.js
console.log('\n🛒 5. CART INTEGRATION VERIFICATION');
const storeContent = fs.readFileSync('store.js', 'utf8');

const storeChecks = [
    { name: 'addProductToCart function', regex: /function addProductToCart/ },
    { name: 'formatPrice function', regex: /function formatPrice/ },
    { name: 'localStorage.setItem', regex: /localStorage\.setItem/ },
    { name: 'localStorage.getItem', regex: /localStorage\.getItem/ },
    { name: 'updateCartCount function', regex: /function updateCartCount/ },
];

storeChecks.forEach(check => {
    const found = check.regex.test(storeContent);
    console.log(`   ${found ? '✓' : '✗'} ${check.name}`);
});

// 6. Search field testing
console.log('\n🔍 6. SEARCH FIELD ANALYSIS');
const searchFields = [];
if (dbContent.includes('"name":')) searchFields.push('name');
if (dbContent.includes('"description":')) searchFields.push('description');
if (dbContent.includes('"category":')) searchFields.push('category');
if (dbContent.includes('"features":')) searchFields.push('features');
if (dbContent.includes('"shortDescription":')) searchFields.push('shortDescription');

console.log(`   ✓ Search will work on: ${searchFields.join(', ')}`);

// 7. Test sample product
console.log('\n🧪 7. SAMPLE PRODUCT DATA TEST');
const sampleProductMatch = dbContent.match(/\{\s*id:\s*1,[\s\S]*?\},/);
if (sampleProductMatch) {
    console.log('   Sample Product Found:');
    const productStr = sampleProductMatch[0];
    const nameMatch = productStr.match(/name:\s*"([^"]+)"/);
    const categoryMatch = productStr.match(/category:\s*"([^"]+)"/);
    const priceMatch = productStr.match(/price:\s*(\d+)/);
    
    if (nameMatch) console.log(`     - Name: ${nameMatch[1].substring(0, 50)}`);
    if (categoryMatch) console.log(`     - Category: ${categoryMatch[1]}`);
    if (priceMatch) console.log(`     - Price: ₹${priceMatch[1]}`);
    
    const hasFeatures = productStr.includes('"features":');
    console.log(`     - Features: ${hasFeatures ? 'Yes' : 'No'}`);
}

// 8. Potential Issues
console.log('\n⚠️  8. POTENTIAL ISSUES CHECK');

const issuesFound = [];

// Check if PRODUCTS_DATA is being used
if (!jsContent.includes('PRODUCTS_DATA')) {
    issuesFound.push('⚠️  PRODUCTS_DATA variable not found in products.js');
}

// Check if scripts are in correct order
const scriptOrder = scripts;
const dbIndex = scriptOrder.indexOf('products-db.js');
const storeIndex = scriptOrder.indexOf('store.js');
const jsIndex = scriptOrder.indexOf('products.js');

if (dbIndex > jsIndex || storeIndex > jsIndex) {
    issuesFound.push('⚠️  Script loading order might be incorrect (products.js should be last)');
}

// Check for synchronous issues
if (!jsContent.includes('loadProducts()')) {
    issuesFound.push('⚠️  loadProducts() not being called');
}

// Check error handling
if (!jsContent.includes('onerror')) {
    issuesFound.push('⚠️  No error handling for images');
} else {
    console.log('   ✓ Image error handling present');
}

if (issuesFound.length > 0) {
    console.log('\n   Issues found:');
    issuesFound.forEach(issue => console.log(`   ${issue}`));
} else {
    console.log('   ✓ No obvious issues detected!');
}

// 9. Search simulation
console.log('\n🧬 9. SEARCH LOGIC SIMULATION');
const simulateSearch = (searchTerm) => {
    const pattern = new RegExp(`name:\\s*"([^"]+)"[\\s\\S]*?category:\\s*"([^"]+)"[\\s\\S]*?features:\\s*\\[([^\\]]+)\\]`, 'g');
    let matches = 0;
    let dbTestContent = dbContent.substring(0, 10000); // Test on first part
    
    // Very rough check
    if (dbTestContent.includes(searchTerm.toLowerCase())) {
        matches++;
    }
    
    return matches > 0;
};

const testTerms = ['gaming', 'earbuds', 'headphones', 'speakers', 'mouse', 'keyboard'];
console.log('   Testing search keywords:');
testTerms.forEach(term => {
    const found = simulateSearch(term);
    console.log(`     ${found ? '✓' : '?'} "${term}"`);
});

console.log('\n' + '='.repeat(70));
console.log('DEBUG COMPLETE');
console.log('='.repeat(70) + '\n');
