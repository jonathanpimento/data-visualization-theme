/**
 * Analysis DS — Apache ECharts helpers.
 * Tooltips open on click (triggerOn: 'click'). Palette from theme.css.
 */
(function () {
  'use strict';

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function fontVar(name) {
    return cssVar(name).replace(/"/g, '');
  }

  function chartPalette() {
    var c = [];
    for (var i = 1; i <= 8; i++) {
      c.push(cssVar('--chart-' + i));
    }
    return c;
  }

  function tooltipStyle() {
    return {
      triggerOn: 'click',
      confine: true,
      backgroundColor: cssVar('--surface'),
      borderColor: cssVar('--border'),
      borderWidth: 1,
      textStyle: { color: cssVar('--text'), fontSize: 12, fontFamily: fontVar('--font-copy') },
      padding: [10, 14],
      extraCssText: 'border-radius:8px;box-shadow:' + cssVar('--shadow-card'),
    };
  }

  function axisStyle() {
    return {
      axisLine: { lineStyle: { color: cssVar('--grid-line') } },
      axisTick: { show: false },
      axisLabel: {
        color: cssVar('--axis-text'),
        fontFamily: fontVar('--font-numeric'),
        fontSize: 10,
      },
      splitLine: {
        lineStyle: { color: cssVar('--grid-line'), type: [4, 4] },
      },
    };
  }

  function baseOption() {
    return {
      backgroundColor: 'transparent',
      textStyle: {
        fontFamily: fontVar('--font-copy'),
        color: cssVar('--text-muted'),
      },
      animationDuration: 600,
    };
  }

  function registerResize(chart) {
    if (!window.__dsCharts) window.__dsCharts = [];
    window.__dsCharts.push(chart);
  }

  if (!window.__dsResizeBound) {
    window.__dsResizeBound = true;
    window.addEventListener('resize', function () {
      (window.__dsCharts || []).forEach(function (c) {
        try {
          c.resize();
        } catch (e) {}
      });
    });
  }

  function initBar(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var regions = ['NA', 'EU', 'APAC', 'LATAM', 'MEA', 'UKI', 'GC', 'Other'];
    var vals = [82, 71, 91, 56, 48, 63, 74, 39];
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign(
          {
            trigger: 'item',
            formatter: function (p) {
              return (
                '<strong>' +
                p.name +
                '</strong><br/>Index: <span style="font-family:IBM Plex Mono,monospace">' +
                p.value +
                '</span> · rank #' +
                (vals.slice().sort(function (a, b) {
                  return b - a;
                }).indexOf(p.value) +
                  1)
              );
            },
          },
          tooltipStyle()
        ),
        grid: { left: 44, right: 16, top: 20, bottom: 56 },
        xAxis: Object.assign(
          {
            type: 'category',
            data: regions,
            axisLabel: { rotate: 35, interval: 0 },
          },
          axisStyle()
        ),
        yAxis: Object.assign({ type: 'value', splitNumber: 4, name: 'Index', nameTextStyle: { fontSize: 10, color: cssVar('--text-muted') } }, axisStyle()),
        series: [
          {
            type: 'bar',
            data: vals.map(function (v, i) {
              return {
                value: v,
                itemStyle: { color: c[i % 8], borderRadius: [4, 4, 0, 0] },
              };
            }),
            barMaxWidth: 36,
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initLine(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign({ trigger: 'axis' }, tooltipStyle()),
        legend: {
          bottom: 0,
          textStyle: { color: cssVar('--text-muted'), fontSize: 11 },
          itemWidth: 10,
          itemHeight: 10,
        },
        grid: { left: 48, right: 16, top: 20, bottom: 72 },
        xAxis: Object.assign(
          {
            type: 'category',
            boundaryGap: false,
            data: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
          },
          axisStyle()
        ),
        yAxis: Object.assign({ type: 'value', splitNumber: 4 }, axisStyle()),
        series: [
          {
            name: 'North',
            type: 'line',
            smooth: true,
            symbolSize: 5,
            lineStyle: { width: 2.2, color: c[0] },
            itemStyle: { color: c[0] },
            data: [40, 42, 48, 52, 51, 49, 54, 56],
          },
          {
            name: 'South',
            type: 'line',
            smooth: true,
            symbolSize: 5,
            lineStyle: { width: 2.2, color: c[1] },
            itemStyle: { color: c[1] },
            data: [32, 35, 38, 41, 44, 43, 45, 47],
          },
          {
            name: 'East',
            type: 'line',
            smooth: true,
            symbolSize: 5,
            lineStyle: { width: 2.2, color: c[2] },
            itemStyle: { color: c[2] },
            data: [28, 30, 31, 33, 36, 38, 37, 39],
          },
          {
            name: 'West',
            type: 'line',
            smooth: true,
            symbolSize: 5,
            lineStyle: { width: 2.2, color: c[3] },
            itemStyle: { color: c[3] },
            data: [48, 46, 50, 52, 55, 58, 57, 60],
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initPie(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign({ trigger: 'item', formatter: '{b}<br/>{c} ({d}%)' }, tooltipStyle()),
        legend: {
          type: 'scroll',
          bottom: 0,
          textStyle: { color: cssVar('--text-muted'), fontSize: 10 },
        },
        series: [
          {
            type: 'pie',
            radius: ['34%', '58%'],
            center: ['50%', '44%'],
            avoidLabelOverlap: true,
            itemStyle: { borderRadius: 3, borderColor: cssVar('--surface'), borderWidth: 2 },
            label: { color: cssVar('--text-muted'), fontSize: 10 },
            data: [
              { value: 18, name: 'α Violet', itemStyle: { color: c[0] } },
              { value: 15, name: 'β Teal', itemStyle: { color: c[1] } },
              { value: 14, name: 'γ Coral', itemStyle: { color: c[2] } },
              { value: 12, name: 'δ Yellow', itemStyle: { color: c[3] } },
              { value: 11, name: 'ε Sky', itemStyle: { color: c[4] } },
              { value: 10, name: 'ζ Plum', itemStyle: { color: c[5] } },
              { value: 10, name: 'η Sage', itemStyle: { color: c[6] } },
              { value: 10, name: 'θ Amber', itemStyle: { color: c[7] } },
            ],
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initHistogram(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var bins = ['0–64', '64–128', '128–192', '192–256', '256–320', '320–384', '384–448', '448+'];
    var counts = [9, 14, 22, 38, 52, 41, 28, 12];
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign(
          {
            trigger: 'item',
            formatter: function (p) {
              return 'Bin <strong>' + p.name + '</strong><br/>Count: <span style="font-family:IBM Plex Mono,monospace">' + p.value + '</span>';
            },
          },
          tooltipStyle()
        ),
        grid: { left: 44, right: 16, top: 20, bottom: 48 },
        xAxis: Object.assign(
          {
            type: 'category',
            data: bins,
            axisLabel: { rotate: 28, interval: 0, fontSize: 9 },
          },
          axisStyle()
        ),
        yAxis: Object.assign({ type: 'value', name: 'Count', nameTextStyle: { color: cssVar('--text-muted'), fontSize: 10 } }, axisStyle()),
        series: [
          {
            type: 'bar',
            data: counts.map(function (v, i) {
              return {
                value: v,
                itemStyle: {
                  color: c[i % 8],
                  borderRadius: [3, 3, 0, 0],
                },
              };
            }),
            barCategoryGap: '18%',
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initStackedBar(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign({ trigger: 'axis' }, tooltipStyle()),
        legend: {
          bottom: 0,
          textStyle: { color: cssVar('--text-muted'), fontSize: 10 },
        },
        grid: { left: 44, right: 16, top: 20, bottom: 72 },
        xAxis: Object.assign({ type: 'category', data: ['W1', 'W2', 'W3', 'W4', 'W5'] }, axisStyle()),
        yAxis: Object.assign({ type: 'value', max: 100 }, axisStyle()),
        series: [
          {
            name: 'New',
            type: 'bar',
            stack: 'total',
            emphasis: { focus: 'series' },
            itemStyle: { color: c[0] },
            data: [22, 24, 26, 25, 28],
          },
          {
            name: 'Returning',
            type: 'bar',
            stack: 'total',
            emphasis: { focus: 'series' },
            itemStyle: { color: c[1] },
            data: [18, 17, 16, 18, 17],
          },
          {
            name: 'Partner',
            type: 'bar',
            stack: 'total',
            emphasis: { focus: 'series' },
            itemStyle: { color: c[2] },
            data: [12, 11, 13, 14, 13],
          },
          {
            name: 'Other',
            type: 'bar',
            stack: 'total',
            emphasis: { focus: 'series' },
            itemStyle: { color: c[3], borderRadius: [4, 4, 0, 0] },
            data: [10, 9, 8, 9, 8],
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initStackedArea(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign({ trigger: 'axis' }, tooltipStyle()),
        legend: {
          bottom: 0,
          textStyle: { color: cssVar('--text-muted'), fontSize: 10 },
        },
        grid: { left: 48, right: 16, top: 20, bottom: 80 },
        xAxis: Object.assign(
          {
            type: 'category',
            boundaryGap: false,
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
          },
          axisStyle()
        ),
        yAxis: Object.assign({ type: 'value' }, axisStyle()),
        series: [
          {
            name: 'Layer A',
            type: 'line',
            stack: 'Total',
            smooth: true,
            areaStyle: { opacity: 0.32 },
            lineStyle: { width: 1.2, color: c[0] },
            itemStyle: { color: c[0] },
            data: [12, 14, 16, 18, 20, 22, 24, 26],
          },
          {
            name: 'Layer B',
            type: 'line',
            stack: 'Total',
            smooth: true,
            areaStyle: { opacity: 0.35 },
            lineStyle: { width: 1.2, color: c[1] },
            itemStyle: { color: c[1] },
            data: [10, 10, 11, 12, 13, 14, 14, 15],
          },
          {
            name: 'Layer C',
            type: 'line',
            stack: 'Total',
            smooth: true,
            areaStyle: { opacity: 0.38 },
            lineStyle: { width: 1.2, color: c[2] },
            itemStyle: { color: c[2] },
            data: [8, 9, 9, 10, 11, 11, 12, 12],
          },
          {
            name: 'Layer D',
            type: 'line',
            stack: 'Total',
            smooth: true,
            areaStyle: { opacity: 0.4 },
            lineStyle: { width: 1.2, color: c[3] },
            itemStyle: { color: c[3] },
            data: [6, 7, 7, 8, 8, 9, 9, 10],
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initSankey(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        tooltip: Object.assign(
          {
            trigger: 'item',
            formatter: function (p) {
              if (p.dataType === 'edge') {
                return p.data.source + ' → ' + p.data.target + '<br/><span style="font-family:IBM Plex Mono,monospace">' + p.data.value + '</span>';
              }
              return p.name;
            },
          },
          tooltipStyle()
        ),
        series: [
          {
            type: 'sankey',
            emphasis: { focus: 'adjacency' },
            layout: 'none',
            nodeAlign: 'justify',
            nodeWidth: 14,
            nodeGap: 12,
            draggable: false,
            label: { color: cssVar('--text-muted'), fontSize: 10, fontFamily: fontVar('--font-copy') },
            lineStyle: { color: 'source', curveness: 0.48, opacity: 0.42 },
            data: [
              { name: 'Paid', itemStyle: { color: c[0], borderColor: c[0] } },
              { name: 'Organic', itemStyle: { color: c[1], borderColor: c[1] } },
              { name: 'Email', itemStyle: { color: c[2], borderColor: c[2] } },
              { name: 'Social', itemStyle: { color: c[4], borderColor: c[4] } },
              { name: 'Hub', itemStyle: { color: c[5], borderColor: c[5] } },
              { name: 'Qualified', itemStyle: { color: c[3], borderColor: c[3] } },
              { name: 'Opportunity', itemStyle: { color: c[6], borderColor: c[6] } },
              { name: 'Closed', itemStyle: { color: c[7], borderColor: c[7] } },
            ],
            links: [
              { source: 'Paid', target: 'Hub', value: 36 },
              { source: 'Organic', target: 'Hub', value: 32 },
              { source: 'Email', target: 'Hub', value: 20 },
              { source: 'Social', target: 'Hub', value: 12 },
              { source: 'Hub', target: 'Qualified', value: 100 },
              { source: 'Qualified', target: 'Opportunity', value: 44 },
              { source: 'Qualified', target: 'Closed', value: 56 },
            ],
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function initVenn(el, palette) {
    if (!el || typeof echarts === 'undefined') return;
    var c = palette;
    var soft0 = cssVar('--chart-1-soft');
    var soft1 = cssVar('--chart-2-soft');
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(
      Object.assign(baseOption(), {
        legend: { show: false },
        tooltip: Object.assign(
          {
            trigger: 'item',
            formatter: function () {
              return (
                '<strong>Overlap (illustrative)</strong><br/>|A only|: <span style="font-family:IBM Plex Mono,monospace">120</span><br/>|B only|: <span style="font-family:IBM Plex Mono,monospace">95</span><br/>|A∩B|: <span style="font-family:IBM Plex Mono,monospace">48</span>'
              );
            },
          },
          tooltipStyle()
        ),
        xAxis: { show: false, min: 0, max: 400 },
        yAxis: { show: false, min: 0, max: 400 },
        grid: { left: 0, right: 0, top: 0, bottom: 0 },
        series: [
          {
            type: 'scatter',
            data: [[192, 200]],
            symbolSize: 240,
            itemStyle: { opacity: 0 },
            tooltip: { show: true },
            clip: false,
          },
        ],
        graphic: [
          {
            type: 'circle',
            shape: { cx: 136, cy: 200, r: 80 },
            style: { fill: soft0, stroke: c[0], lineWidth: 1.5, opacity: 1 },
            z: 1,
            silent: true,
          },
          {
            type: 'circle',
            shape: { cx: 248, cy: 200, r: 80 },
            style: { fill: soft1, stroke: c[1], lineWidth: 1.5, opacity: 1 },
            z: 2,
            silent: true,
          },
          {
            type: 'text',
            style: {
              text: 'A only',
              x: 84,
              y: 198,
              fill: cssVar('--text-muted'),
              font: '11px ' + fontVar('--font-copy'),
              textAlign: 'center',
            },
            z: 3,
            silent: true,
          },
          {
            type: 'text',
            style: {
              text: 'B only',
              x: 300,
              y: 198,
              fill: cssVar('--text-muted'),
              font: '11px ' + fontVar('--font-copy'),
              textAlign: 'center',
            },
            z: 3,
            silent: true,
          },
          {
            type: 'text',
            style: {
              text: 'A ∩ B',
              x: 192,
              y: 196,
              fill: cssVar('--text'),
              font: '600 12px ' + fontVar('--font-copy'),
              textAlign: 'center',
            },
            z: 4,
            silent: true,
          },
        ],
      })
    );
    registerResize(chart);
    return chart;
  }

  function boot() {
    var palette = chartPalette();
    initBar(document.getElementById('ds-chart-bar'), palette);
    initLine(document.getElementById('ds-chart-line'), palette);
    initPie(document.getElementById('ds-chart-pie'), palette);
    initHistogram(document.getElementById('ds-chart-histogram'), palette);
    initStackedBar(document.getElementById('ds-chart-stacked-bar'), palette);
    initStackedArea(document.getElementById('ds-chart-stacked-area'), palette);
    initVenn(document.getElementById('ds-chart-venn'), palette);
    initSankey(document.getElementById('ds-chart-sankey'), palette);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.DsCharts = {
    cssVar: cssVar,
    fontVar: fontVar,
    chartPalette: chartPalette,
    baseOption: baseOption,
    axisStyle: axisStyle,
    tooltipStyle: tooltipStyle,
    trackChart: registerResize,
    initBar: initBar,
    initLine: initLine,
    initPie: initPie,
    initHistogram: initHistogram,
    initStackedBar: initStackedBar,
    initStackedArea: initStackedArea,
    initSankey: initSankey,
    initVenn: initVenn,
  };
})();
