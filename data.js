// UK Office Fit-Out Construction Cost Data (2024 Rates)
// All costs in GBP per square foot

const CostData = {
    // Regional cost indices (relative to UK average = 1.00)
    regionalIndices: {
        'london-city': 1.35,
        'london-west-end': 1.40,
        'south-east': 1.15,
        'south-west': 1.05,
        'midlands': 0.95,
        'north-west': 0.92,
        'north-east': 0.88,
        'scotland': 0.90,
        'wales': 0.85
    },

    // Region display names
    regionNames: {
        'london-city': 'London (City)',
        'london-west-end': 'London (West End)',
        'south-east': 'South East',
        'south-west': 'South West',
        'midlands': 'Midlands',
        'north-west': 'North West',
        'north-east': 'North East',
        'scotland': 'Scotland',
        'wales': 'Wales'
    },

    // Base costs per sq ft (UK average - before regional adjustment)
    baseCosts: {
        'cat-a': {
            'basic': { low: 45, mid: 55, high: 65 },
            'standard': { low: 55, mid: 70, high: 85 },
            'premium': { low: 75, mid: 95, high: 115 },
            'high-end': { low: 100, mid: 125, high: 150 }
        },
        'cat-a-plus': {
            'basic': { low: 60, mid: 75, high: 90 },
            'standard': { low: 80, mid: 100, high: 120 },
            'premium': { low: 110, mid: 135, high: 160 },
            'high-end': { low: 145, mid: 175, high: 205 }
        },
        'cat-b': {
            'basic': { low: 70, mid: 85, high: 100 },
            'standard': { low: 95, mid: 115, high: 135 },
            'premium': { low: 130, mid: 160, high: 190 },
            'high-end': { low: 180, mid: 220, high: 260 }
        }
    },

    // Cost breakdown by element (percentage of total)
    costElements: {
        'cat-a': {
            'Raised Access Flooring': 12,
            'Suspended Ceilings': 10,
            'M&E Services': 35,
            'Fire Protection': 8,
            'Decoration': 5,
            'Preliminaries': 15,
            'Professional Fees': 10,
            'Contingency': 5
        },
        'cat-b': {
            'Partitions & Doors': 15,
            'Joinery & Furniture': 12,
            'Floor Finishes': 10,
            'Ceiling Works': 8,
            'M&E Fit-Out': 25,
            'IT Infrastructure': 8,
            'Decoration & Finishes': 7,
            'Preliminaries': 8,
            'Professional Fees': 5,
            'Contingency': 2
        }
    },

    // Detailed cost elements with typical ranges (£/sq ft)
    detailedElements: {
        'cat-a': [
            { name: 'Raised Access Flooring', low: 8, mid: 12, high: 18, unit: 'sq ft' },
            { name: 'Suspended Ceilings', low: 6, mid: 10, high: 15, unit: 'sq ft' },
            { name: 'Mechanical Services', low: 12, mid: 18, high: 28, unit: 'sq ft' },
            { name: 'Electrical Services', low: 10, mid: 15, high: 22, unit: 'sq ft' },
            { name: 'Fire Protection', low: 4, mid: 6, high: 10, unit: 'sq ft' },
            { name: 'Decoration', low: 3, mid: 5, high: 8, unit: 'sq ft' },
            { name: 'Toilet Cores', low: 2, mid: 4, high: 6, unit: 'sq ft' },
            { name: 'Preliminaries', low: 8, mid: 12, high: 18, unit: 'sq ft' }
        ],
        'cat-b': [
            { name: 'Partitions (Glass)', low: 12, mid: 20, high: 35, unit: 'sq ft' },
            { name: 'Partitions (Solid)', low: 6, mid: 10, high: 16, unit: 'sq ft' },
            { name: 'Joinery & Reception', low: 8, mid: 15, high: 30, unit: 'sq ft' },
            { name: 'Furniture', low: 15, mid: 25, high: 45, unit: 'sq ft' },
            { name: 'Floor Finishes', low: 6, mid: 12, high: 25, unit: 'sq ft' },
            { name: 'Ceiling Modifications', low: 4, mid: 8, high: 14, unit: 'sq ft' },
            { name: 'M&E Modifications', low: 12, mid: 22, high: 38, unit: 'sq ft' },
            { name: 'IT/AV Infrastructure', low: 8, mid: 15, high: 28, unit: 'sq ft' },
            { name: 'Decoration', low: 4, mid: 7, high: 12, unit: 'sq ft' },
            { name: 'Signage & Branding', low: 2, mid: 5, high: 10, unit: 'sq ft' }
        ]
    },

    // Quality level descriptions
    qualityDescriptions: {
        'basic': {
            title: 'Basic / Economy',
            description: 'Cost-effective solution with standard finishes. Suitable for back-office or short-term occupancy.',
            features: ['Standard carpet tiles', 'Basic ceiling grid', 'Essential M&E', 'Minimal partitioning']
        },
        'standard': {
            title: 'Standard / Good',
            description: 'Professional finish suitable for most corporate environments. Good balance of cost and quality.',
            features: ['Quality carpet/vinyl', 'Metal ceiling tiles', 'Enhanced lighting', 'Glass partitions']
        },
        'premium': {
            title: 'Premium / High Quality',
            description: 'High-specification fit-out for prestigious corporate headquarters or client-facing spaces.',
            features: ['Designer flooring', 'Feature ceilings', 'Smart building tech', 'High-spec joinery']
        },
        'high-end': {
            title: 'High-End / Bespoke',
            description: 'Luxury specification with bespoke design elements. Top-tier materials and finishes throughout.',
            features: ['Bespoke materials', 'Architectural features', 'Full automation', 'Premium AV systems']
        }
    },

    // Fit-out type descriptions
    fitoutDescriptions: {
        'cat-a': {
            title: 'CAT A (Shell & Core)',
            description: 'Basic fit-out bringing the building to a lettable standard. Includes raised floors, suspended ceilings, basic M&E distribution, and fire protection.'
        },
        'cat-a-plus': {
            title: 'CAT A+ (Enhanced Shell)',
            description: 'Enhanced CAT A with some tenant improvements. May include meeting rooms, basic breakout areas, and improved finishes.'
        },
        'cat-b': {
            title: 'CAT B (Tenant Fit-Out)',
            description: 'Complete workplace fit-out including partitions, furniture, finishes, and specialist systems tailored to tenant requirements.'
        }
    },

    // Get adjusted cost for region and quality
    getCost: function(fitoutType, quality, region) {
        const baseCost = this.baseCosts[fitoutType]?.[quality];
        if (!baseCost) return null;

        const regionalIndex = this.regionalIndices[region] || 1.0;

        return {
            low: Math.round(baseCost.low * regionalIndex),
            mid: Math.round(baseCost.mid * regionalIndex),
            high: Math.round(baseCost.high * regionalIndex)
        };
    },

    // Get all regions
    getRegions: function() {
        return Object.keys(this.regionNames);
    },

    // Get all quality levels
    getQualityLevels: function() {
        return ['basic', 'standard', 'premium', 'high-end'];
    },

    // Get all fit-out types
    getFitoutTypes: function() {
        return ['cat-a', 'cat-a-plus', 'cat-b'];
    },

    // Calculate total project cost
    calculateProjectCost: function(fitoutType, quality, region, areaSqFt) {
        const costs = this.getCost(fitoutType, quality, region);
        if (!costs) return null;

        return {
            low: costs.low * areaSqFt,
            mid: costs.mid * areaSqFt,
            high: costs.high * areaSqFt,
            perSqFt: costs
        };
    },

    // Generate cost matrix for all regions and qualities
    generateCostMatrix: function(fitoutType = 'cat-b') {
        const matrix = [];
        const regions = this.getRegions();
        const qualities = this.getQualityLevels();

        for (const region of regions) {
            const row = {
                region: region,
                regionName: this.regionNames[region],
                costs: {}
            };

            for (const quality of qualities) {
                const cost = this.getCost(fitoutType, quality, region);
                if (cost) {
                    row.costs[quality] = cost;
                }
            }

            matrix.push(row);
        }

        return matrix;
    }
};

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CostData;
}
