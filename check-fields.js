#!/usr/bin/env node
/**
 * Identify products missing required fields for search
 */

const fs = require('fs');
const content = fs.readFileSync('products-db.js', 'utf8');

console.log('\n' + '='.repeat(70));
console.log('FIELD COMPLETENESS CHECK');
console.log('='.repeat(70) + '\n');

// Extract all products
const productMatches = content.match(/\{\s*id:\s*(\d+),[\s\S]*?\},/g) || [];

console.log(`Total products found: ${productMatches.length}\n`);

let issues = [];

productMatches.forEach((productStr, idx) => {
    const idMatch = productStr.match(/id:\s*(\d+)/);
    const nameMatch = productStr.match(/name:\s*"([^"]+)"/);
    const id = idMatch ? idMatch[1] : '?';
    const name = nameMatch ? nameMatch[1].substring(0, 40) : '?';
    
    // Check required fields
    const hasDescription = productStr.includes('description:');
    const hasShortDescription = productStr.includes('shortDescription:');
    const hasCategory = productStr.includes('category:');
    const hasFeatures = productStr.includes('features:');
    const hasImage = productStr.includes('image:');
    const hasPrice = productStr.includes('price:');
    
    let missingFields = [];
    if (!hasDescription) missingFields.push('description');
    if (!hasShortDescription) missingFields.push('shortDescription');
    if (!hasCategory) missingFields.push('category');
    if (!hasFeatures) missingFields.push('features');
    if (!hasImage) missingFields.push('image');
    if (!hasPrice) missingFields.push('price');
    
    if (missingFields.length > 0) {
        issues.push({
            id,
            name,
            missing: missingFields
        });
        console.log(`❌ Product ${id} (${name}...)`);
        console.log(`   Missing: ${missingFields.join(', ')}`);
    }
});

if (issues.length === 0) {
    console.log('✅ All products have required fields!');
} else {
    console.log(`\n⚠️  Found ${issues.length} products with missing fields`);
}

console.log('\n' + '='.repeat(70) + '\n');
