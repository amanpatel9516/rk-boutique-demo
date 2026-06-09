// Premium SVG Charts rendering for RK Boutique Admin Dashboard
// Hand-crafted SVG charts that are fully responsive, performant, and visual masterpieces.

export function renderRevenueChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const width = container.clientWidth || 500;
  const height = 220;
  const padding = { top: 20, right: 30, bottom: 30, left: 55 };
  
  // Data: Jan to June revenue (aspirational trend)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const data = [180000, 240000, 210000, 310000, 390000, 482000];
  const maxVal = 500000;
  const minVal = 100000;
  
  // Helper to map values to coordinates
  const getX = (index) => padding.left + (index * (width - padding.left - padding.right) / (data.length - 1));
  const getY = (value) => padding.top + ((maxVal - value) * (height - padding.top - padding.bottom) / (maxVal - minVal));

  // Build gridlines
  let gridLinesHtml = '';
  const yTicks = 4;
  for (let i = 0; i <= yTicks; i++) {
    const val = minVal + (i * (maxVal - minVal) / yTicks);
    const y = getY(val);
    gridLinesHtml += `
      <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#EBE6DF" stroke-dasharray="4,4" stroke-width="1"/>
      <text x="${padding.left - 10}" y="${y + 4}" fill="#777777" font-size="10" font-family="Montserrat, sans-serif" text-anchor="end">₹${val/1000}K</text>
    `;
  }

  // Draw months text on x-axis
  let xLabelsHtml = '';
  months.forEach((month, idx) => {
    const x = getX(idx);
    xLabelsHtml += `
      <text x="${x}" y="${height - 8}" fill="#777777" font-size="11" font-family="Montserrat, sans-serif" text-anchor="middle">${month}</text>
      <circle cx="${x}" cy="${getY(data[idx])}" r="4" fill="#C5A572" stroke="#FFFFFF" stroke-width="1.5" class="chart-point" data-value="₹${data[idx].toLocaleString('en-IN')}"/>
    `;
  });

  // Calculate line path (using smooth curves)
  let pathD = `M ${getX(0)} ${getY(data[0])}`;
  for (let i = 1; i < data.length; i++) {
    const x0 = getX(i - 1);
    const y0 = getY(data[i - 1]);
    const x1 = getX(i);
    const y1 = getY(data[i]);
    const cpX1 = x0 + (x1 - x0) / 2;
    const cpY1 = y0;
    const cpX2 = x0 + (x1 - x0) / 2;
    const cpY2 = y1;
    pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x1} ${y1}`;
  }

  // Calculate area path for gradient fill
  const areaD = `${pathD} L ${getX(data.length - 1)} ${height - padding.bottom} L ${getX(0)} ${height - padding.bottom} Z`;

  const svgHtml = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow: visible;">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#D4AF37" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      
      <!-- Gridlines -->
      <g>${gridLinesHtml}</g>
      
      <!-- Area Under Line -->
      <path d="${areaD}" fill="url(#areaGrad)" />
      
      <!-- Curve Line -->
      <path d="${pathD}" fill="none" stroke="#C5A572" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      
      <!-- X-Axis Labels & Points -->
      <g>${xLabelsHtml}</g>
    </svg>
  `;

  container.innerHTML = svgHtml;
}

export function renderTrafficChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const width = container.clientWidth || 300;
  const height = 220;
  const cx = width / 2;
  const cy = height / 2 - 10;
  const r = 60;
  
  // Data: Traffic sources in percentage
  const data = [
    { label: 'Instagram Feed', pct: 45, color: '#D4AF37' },
    { label: 'WhatsApp Links', pct: 30, color: '#C5A572' },
    { label: 'Direct/Web Search', pct: 15, color: '#111111' },
    { label: 'Referrals', pct: 10, color: '#777777' }
  ];

  let cumulativeAngle = 0;
  let chartSlicesHtml = '';
  
  // Convert percentage to arc paths
  data.forEach((slice) => {
    const angle = (slice.pct / 100) * 360;
    
    // Draw donut segment
    const x1 = cx + r * Math.cos((cumulativeAngle - 90) * Math.PI / 180);
    const y1 = cy + r * Math.sin((cumulativeAngle - 90) * Math.PI / 180);
    
    cumulativeAngle += angle;
    
    const x2 = cx + r * Math.cos((cumulativeAngle - 90) * Math.PI / 180);
    const y2 = cy + r * Math.sin((cumulativeAngle - 90) * Math.PI / 180);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    chartSlicesHtml += `
      <path d="M ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2}" 
            fill="none" 
            stroke="${slice.color}" 
            stroke-width="18"
            stroke-linecap="butt" />
    `;
  });

  // Legend HTML
  let legendHtml = '<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 10px;">';
  data.forEach((slice) => {
    legendHtml += `
      <div style="display: flex; align-items: center; font-size: 11px; font-family: Montserrat, sans-serif; color: #444;">
        <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background-color: ${slice.color}; margin-right: 6px;"></span>
        ${slice.label} (${slice.pct}%)
      </div>
    `;
  });
  legendHtml += '</div>';

  container.innerHTML = `
    <div style="position: relative; height: 100%;">
      <svg width="100%" height="${height - 40}" viewBox="0 0 ${width} ${height - 40}">
        <!-- Inner shadow/background circle for donut effect -->
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FAF8F5" stroke-width="20" />
        
        <!-- Slices -->
        ${chartSlicesHtml}
        
        <!-- Center label -->
        <circle cx="${cx}" cy="${cy}" r="${r - 12}" fill="#FFFFFF" />
        <text x="${cx}" y="${cy - 2}" fill="#111111" font-size="14" font-weight="bold" font-family="Playfair Display, serif" text-anchor="middle">12.4K</text>
        <text x="${cx}" y="${cy + 10}" fill="#777777" font-size="9" font-family="Montserrat, sans-serif" text-anchor="middle">VISITORS</text>
      </svg>
      ${legendHtml}
    </div>
  `;
}

export function renderLeadsGrowthChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const width = container.clientWidth || 300;
  const height = 220;
  const padding = { top: 20, right: 20, bottom: 30, left: 30 };

  // Data: New leads gathered weekly in last 5 weeks
  const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'];
  const values = [120, 180, 240, 280, 300]; // sum = 1120 total leads showing growth
  const maxVal = 350;

  const getX = (index) => padding.left + (index * (width - padding.left - padding.right) / weeks.length) + 12;
  const getY = (val) => padding.top + ((maxVal - val) * (height - padding.top - padding.bottom) / maxVal);
  const barWidth = Math.min(24, (width - padding.left - padding.right) / weeks.length - 12);

  let barsHtml = '';
  weeks.forEach((week, idx) => {
    const x = getX(idx);
    const y = getY(values[idx]);
    const barHeight = height - padding.bottom - y;
    
    // Draw rounded top bars
    barsHtml += `
      <rect x="${x - barWidth/2}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" ry="4" fill="#111111" />
      <rect x="${x - barWidth/2}" y="${y}" width="${barWidth}" height="${Math.min(10, barHeight)}" rx="4" ry="4" fill="#C5A572" />
      <text x="${x}" y="${height - 10}" fill="#777777" font-size="10" font-family="Montserrat, sans-serif" text-anchor="middle">${week}</text>
      <text x="${x}" y="${y - 6}" fill="#111111" font-weight="600" font-size="10" font-family="Montserrat, sans-serif" text-anchor="middle">${values[idx]}</text>
    `;
  });

  container.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}">
      <!-- Gridline at bottom -->
      <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="#111111" stroke-width="1"/>
      ${barsHtml}
    </svg>
  `;
}
