const MATRIX_DATA = [
    { id: 1, name: "Mechanical Studio Keyboard", segment: "electronics", valuation: 115.00 },
    { id: 2, name: "Ergonomic Optical Trackball", segment: "electronics", valuation: 58.50 },
    { id: 3, name: "Insulated Heavy Parka Coat", segment: "apparel", valuation: 145.00 },
    { id: 4, name: "Waterproof Canvas Backpack", segment: "apparel", valuation: 38.00 },
    { id: 5, name: "High-Refresh IPS Panel Display", segment: "electronics", valuation: 295.00 }
];

const outputLayout = document.getElementById('catalog-target');
const filterSelection = document.getElementById('catDropdown');
const sortSelection = document.getElementById('sortDropdown');

filterSelection.addEventListener('change', runTransformationPipeline);
sortSelection.addEventListener('change', runTransformationPipeline);

runTransformationPipeline();

function runTransformationPipeline() {
    let mutationArray = [...MATRIX_DATA];
    
    if (filterSelection.value !== 'all') {
        mutationArray = mutationArray.filter(element => element.segment === filterSelection.value);
    }
    
    if (sortSelection.value === 'low-to-high') {
        mutationArray.sort((a, b) => a.valuation - b.valuation);
    } else if (sortSelection.value === 'high-to-low') {
        mutationArray.sort((a, b) => b.valuation - a.valuation);
    }

    renderCatalogDOM(mutationArray);
}

function renderCatalogDOM(activeArray) {
    outputLayout.innerHTML = "";
    activeArray.forEach(product => {
        const node = document.createElement('div');
        node.className = 'product-node';
        node.innerHTML = `
            <div>
                <span class="cat-tag">${product.segment}</span>
                <h3 class="title-text">${product.name}</h3>
            </div>
            <div class="price-text">$${product.valuation.toFixed(2)}</div>
        `;
        outputLayout.appendChild(node);
    });
}