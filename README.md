# UK Office Fit-Out Cost Visualizer

An interactive web application for visualizing construction cost matrix data for office fit-out projects in the UK.

## Features

- **Interactive Cost Matrix Heatmap**: Visual comparison of costs across regions and quality levels
- **Regional Cost Comparison**: Bar charts showing cost variations by UK region
- **Fit-Out Type Analysis**: Compare CAT A, CAT A+, and CAT B fit-out costs
- **Cost Breakdown Charts**: Doughnut charts showing element-by-element cost distribution
- **Quality Level Ranges**: Stacked bar charts showing cost ranges from basic to high-end
- **Detailed Cost Tables**: Full matrix of costs per square foot by region and specification
- **Project Cost Calculator**: Input your project area to get estimated total costs

## Cost Data Coverage

### Regions
- London (City & West End)
- South East
- South West
- Midlands
- North West
- North East
- Scotland
- Wales

### Fit-Out Types
- **CAT A (Shell & Core)**: Basic fit-out to lettable standard
- **CAT A+**: Enhanced CAT A with tenant improvements
- **CAT B (Tenant Fit-Out)**: Complete workplace fit-out

### Quality Levels
- Basic / Economy
- Standard / Good
- Premium / High Quality
- High-End / Bespoke

## Usage

1. Open `index.html` in a web browser
2. Use the dropdown filters to select:
   - Region
   - Fit-out type (CAT A, CAT A+, CAT B)
   - Quality level
   - Project area (sq ft)
3. Click "Calculate Costs" to update all visualizations
4. Explore the interactive charts and tables

## Files

- `index.html` - Main application HTML
- `styles.css` - Styling and layout
- `data.js` - UK construction cost data model
- `app.js` - Application logic and chart rendering

## Data Sources

Cost data is based on 2024 UK market rates and is for indicative purposes only. Actual project costs may vary based on specific requirements, site conditions, and market fluctuations.

## Technologies

- HTML5 / CSS3
- Vanilla JavaScript
- Chart.js for visualizations