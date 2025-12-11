// UK Office Fit-Out Cost Visualizer Application

// Chart instances
let breakdownChart = null;
let regionalChart = null;
let fitoutChart = null;
let rangeChart = null;

// Color palette
const colors = {
    primary: '#1e3a5f',
    secondary: '#3498db',
    accent: '#e74c3c',
    success: '#27ae60',
    warning: '#f39c12',
    purple: '#9b59b6',
    teal: '#1abc9c',
    orange: '#e67e22'
};

const chartColors = [
    colors.secondary,
    colors.success,
    colors.warning,
    colors.accent,
    colors.purple,
    colors.teal,
    colors.orange,
    colors.primary
];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set up event listeners
    document.getElementById('calculate-btn').addEventListener('click', updateDashboard);
    document.getElementById('region-select').addEventListener('change', updateDashboard);
    document.getElementById('fitout-type').addEventListener('change', updateDashboard);
    document.getElementById('quality-level').addEventListener('change', updateDashboard);
    document.getElementById('area-size').addEventListener('change', updateDashboard);

    // Initial render
    updateDashboard();
}

function updateDashboard() {
    const region = document.getElementById('region-select').value;
    const fitoutType = document.getElementById('fitout-type').value;
    const quality = document.getElementById('quality-level').value;
    const area = parseInt(document.getElementById('area-size').value) || 10000;

    // Update summary cards
    updateSummaryCards(fitoutType, quality, region, area);

    // Update cost matrix heatmap
    renderCostMatrix(fitoutType);

    // Update charts
    renderBreakdownChart(fitoutType, quality, region, area);
    renderRegionalChart(fitoutType, quality);
    renderFitoutComparisonChart(quality, region);
    renderRangeChart(fitoutType, region);

    // Update detailed table
    renderCostTable(fitoutType);

    // Update elements breakdown
    renderElementsBreakdown(fitoutType, quality, region, area);
}

function updateSummaryCards(fitoutType, quality, region, area) {
    // Handle "all" selections with defaults
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const effectiveQuality = quality === 'all' ? 'standard' : quality;
    const effectiveRegion = region === 'all' ? 'london-city' : region;

    const projectCost = CostData.calculateProjectCost(effectiveFitout, effectiveQuality, effectiveRegion, area);
    const regionalIndex = CostData.regionalIndices[effectiveRegion] || 1.0;

    if (projectCost) {
        document.getElementById('total-cost').textContent = formatCurrency(projectCost.mid);
        document.getElementById('cost-per-sqft').textContent = `£${projectCost.perSqFt.mid}`;
    } else {
        document.getElementById('total-cost').textContent = '£0';
        document.getElementById('cost-per-sqft').textContent = '£0';
    }

    document.getElementById('regional-index').textContent = regionalIndex.toFixed(2);
}

function renderCostMatrix(fitoutType) {
    const container = document.getElementById('cost-matrix');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const matrix = CostData.generateCostMatrix(effectiveFitout);
    const qualities = CostData.getQualityLevels();

    // Find min and max for color scaling
    let minCost = Infinity, maxCost = 0;
    matrix.forEach(row => {
        qualities.forEach(q => {
            if (row.costs[q]) {
                minCost = Math.min(minCost, row.costs[q].mid);
                maxCost = Math.max(maxCost, row.costs[q].mid);
            }
        });
    });

    let html = '';

    // Header row
    html += '<div class="matrix-row">';
    html += '<div class="matrix-cell row-header">Region</div>';
    qualities.forEach(q => {
        html += `<div class="matrix-cell header">${capitalizeFirst(q)}</div>`;
    });
    html += '</div>';

    // Data rows
    matrix.forEach(row => {
        html += '<div class="matrix-row">';
        html += `<div class="matrix-cell row-header">${row.regionName}</div>`;
        qualities.forEach(q => {
            const cost = row.costs[q]?.mid || 0;
            const color = getCostColor(cost, minCost, maxCost);
            html += `<div class="matrix-cell" style="background: ${color}" title="${row.regionName} - ${capitalizeFirst(q)}: £${cost}/sq ft">£${cost}</div>`;
        });
        html += '</div>';
    });

    container.innerHTML = html;
}

function getCostColor(value, min, max) {
    const range = max - min;
    const ratio = (value - min) / range;

    // Gradient from green (low) through yellow to red (high)
    if (ratio < 0.5) {
        // Green to yellow
        const r = Math.round(39 + (243 - 39) * (ratio * 2));
        const g = Math.round(174 + (156 - 174) * (ratio * 2));
        const b = Math.round(96 + (18 - 96) * (ratio * 2));
        return `rgb(${r}, ${g}, ${b})`;
    } else {
        // Yellow to red
        const r = Math.round(243 + (231 - 243) * ((ratio - 0.5) * 2));
        const g = Math.round(156 - 156 * ((ratio - 0.5) * 2));
        const b = Math.round(18 + (76 - 18) * ((ratio - 0.5) * 2));
        return `rgb(${r}, ${g}, ${b})`;
    }
}

function renderBreakdownChart(fitoutType, quality, region, area) {
    const ctx = document.getElementById('breakdown-chart').getContext('2d');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const elementsKey = effectiveFitout === 'cat-a-plus' ? 'cat-a' : effectiveFitout;
    const elements = CostData.costElements[elementsKey] || CostData.costElements['cat-b'];

    const labels = Object.keys(elements);
    const data = Object.values(elements);

    if (breakdownChart) {
        breakdownChart.destroy();
    }

    breakdownChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: chartColors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 15,
                        usePointStyle: true,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });
}

function renderRegionalChart(fitoutType, quality) {
    const ctx = document.getElementById('regional-chart').getContext('2d');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const effectiveQuality = quality === 'all' ? 'standard' : quality;

    const regions = CostData.getRegions();
    const labels = regions.map(r => CostData.regionNames[r]);
    const data = regions.map(r => {
        const cost = CostData.getCost(effectiveFitout, effectiveQuality, r);
        return cost ? cost.mid : 0;
    });

    // Sort by cost (descending)
    const sortedData = labels.map((label, i) => ({ label, value: data[i] }))
        .sort((a, b) => b.value - a.value);

    if (regionalChart) {
        regionalChart.destroy();
    }

    regionalChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedData.map(d => d.label),
            datasets: [{
                label: '£ per sq ft',
                data: sortedData.map(d => d.value),
                backgroundColor: sortedData.map((d, i) => {
                    const ratio = i / (sortedData.length - 1);
                    return `rgba(52, 152, 219, ${1 - ratio * 0.5})`;
                }),
                borderColor: colors.secondary,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `£${context.parsed.x} per sq ft`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '£ per sq ft'
                    }
                }
            }
        }
    });
}

function renderFitoutComparisonChart(quality, region) {
    const ctx = document.getElementById('fitout-chart').getContext('2d');
    const effectiveQuality = quality === 'all' ? 'standard' : quality;
    const effectiveRegion = region === 'all' ? 'london-city' : region;

    const fitoutTypes = CostData.getFitoutTypes();
    const labels = fitoutTypes.map(f => CostData.fitoutDescriptions[f].title);

    const lowData = fitoutTypes.map(f => {
        const cost = CostData.getCost(f, effectiveQuality, effectiveRegion);
        return cost ? cost.low : 0;
    });

    const midData = fitoutTypes.map(f => {
        const cost = CostData.getCost(f, effectiveQuality, effectiveRegion);
        return cost ? cost.mid : 0;
    });

    const highData = fitoutTypes.map(f => {
        const cost = CostData.getCost(f, effectiveQuality, effectiveRegion);
        return cost ? cost.high : 0;
    });

    if (fitoutChart) {
        fitoutChart.destroy();
    }

    fitoutChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Low',
                    data: lowData,
                    backgroundColor: colors.success,
                    borderWidth: 0
                },
                {
                    label: 'Mid',
                    data: midData,
                    backgroundColor: colors.secondary,
                    borderWidth: 0
                },
                {
                    label: 'High',
                    data: highData,
                    backgroundColor: colors.accent,
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: £${context.parsed.y} per sq ft`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '£ per sq ft'
                    }
                }
            }
        }
    });
}

function renderRangeChart(fitoutType, region) {
    const ctx = document.getElementById('range-chart').getContext('2d');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const effectiveRegion = region === 'all' ? 'london-city' : region;

    const qualities = CostData.getQualityLevels();
    const labels = qualities.map(q => capitalizeFirst(q));

    const lowData = qualities.map(q => {
        const cost = CostData.getCost(effectiveFitout, q, effectiveRegion);
        return cost ? cost.low : 0;
    });

    const highData = qualities.map(q => {
        const cost = CostData.getCost(effectiveFitout, q, effectiveRegion);
        return cost ? cost.high - cost.low : 0;
    });

    if (rangeChart) {
        rangeChart.destroy();
    }

    rangeChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Base Cost',
                    data: lowData,
                    backgroundColor: colors.secondary,
                    borderWidth: 0
                },
                {
                    label: 'Range',
                    data: highData,
                    backgroundColor: 'rgba(52, 152, 219, 0.4)',
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            if (context.datasetIndex === 0) {
                                return `From: £${context.parsed.y} per sq ft`;
                            } else {
                                const total = lowData[context.dataIndex] + context.parsed.y;
                                return `To: £${total} per sq ft`;
                            }
                        }
                    }
                }
            },
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '£ per sq ft'
                    }
                }
            }
        }
    });
}

function renderCostTable(fitoutType) {
    const tbody = document.getElementById('cost-table-body');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;

    const regions = CostData.getRegions();
    const qualities = CostData.getQualityLevels();

    let html = '';

    regions.forEach(region => {
        html += '<tr>';
        html += `<td>${CostData.regionNames[region]}</td>`;

        // CAT A costs (basic, standard, premium)
        ['basic', 'standard', 'premium'].forEach(q => {
            const cost = CostData.getCost('cat-a', q, region);
            if (cost) {
                const cssClass = getCostClass(cost.mid, 45, 170);
                html += `<td class="${cssClass}">£${cost.low}-${cost.high}</td>`;
            } else {
                html += '<td>-</td>';
            }
        });

        // CAT B costs (basic, standard, premium, high-end)
        qualities.forEach(q => {
            const cost = CostData.getCost('cat-b', q, region);
            if (cost) {
                const cssClass = getCostClass(cost.mid, 70, 360);
                html += `<td class="${cssClass}">£${cost.low}-${cost.high}</td>`;
            } else {
                html += '<td>-</td>';
            }
        });

        html += '</tr>';
    });

    tbody.innerHTML = html;
}

function getCostClass(value, min, max) {
    const range = max - min;
    const ratio = (value - min) / range;

    if (ratio < 0.33) return 'cost-low';
    if (ratio < 0.66) return 'cost-medium';
    return 'cost-high';
}

function renderElementsBreakdown(fitoutType, quality, region, area) {
    const container = document.getElementById('elements-grid');
    const effectiveFitout = fitoutType === 'all' ? 'cat-b' : fitoutType;
    const effectiveQuality = quality === 'all' ? 'standard' : quality;
    const effectiveRegion = region === 'all' ? 'london-city' : region;

    const elementsKey = effectiveFitout === 'cat-a-plus' ? 'cat-a' : effectiveFitout;
    const elements = CostData.detailedElements[elementsKey] || CostData.detailedElements['cat-b'];
    const regionalIndex = CostData.regionalIndices[effectiveRegion] || 1.0;

    // Quality multipliers
    const qualityMultipliers = {
        'basic': 0.8,
        'standard': 1.0,
        'premium': 1.3,
        'high-end': 1.6
    };
    const qualityMult = qualityMultipliers[effectiveQuality] || 1.0;

    let html = '';
    let totalMid = 0;

    elements.forEach((element, index) => {
        const adjustedMid = Math.round(element.mid * regionalIndex * qualityMult);
        const adjustedLow = Math.round(element.low * regionalIndex * qualityMult);
        const adjustedHigh = Math.round(element.high * regionalIndex * qualityMult);
        const elementTotal = adjustedMid * area;
        totalMid += adjustedMid;

        const borderColors = [colors.secondary, colors.success, colors.warning, colors.accent, colors.purple, colors.teal, colors.orange, colors.primary];
        const borderColor = borderColors[index % borderColors.length];

        html += `
            <div class="element-card" style="border-left-color: ${borderColor}">
                <h4>${element.name}</h4>
                <div class="cost">£${adjustedLow}-${adjustedHigh}/sq ft</div>
                <div class="percentage">Est. total: ${formatCurrency(elementTotal)}</div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Utility functions
function formatCurrency(value) {
    if (value >= 1000000) {
        return '£' + (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return '£' + (value / 1000).toFixed(0) + 'K';
    }
    return '£' + value.toFixed(0);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

// Export functions if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateDashboard,
        formatCurrency
    };
}
