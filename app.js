(function () {
  'use strict';

  const STORAGE_PRODUCTS = 'zadoni_products_v1';
  const STORAGE_SALES = 'zadoni_sales_v2';
  const STORAGE_PURCHASES = 'zadoni_purchases_v1';
  const STORAGE_WITHDRAWALS = 'zadoni_withdrawals_v1';
  const STORAGE_PARTNER_CONTRIBUTIONS = 'zadoni_partner_contributions_v1';
  const STORAGE_PARTNER_GOALS = 'zadoni_partner_goals_v1';
  const PARTNERS = ['Adonias', 'Zaine', 'Mayza'];
  const SALE_CHANNELS = ['Presencial', 'Facebook Ads', 'Instagram Orgânico', 'WhatsApp', 'Indicação', 'Outro'];
  const SALE_CHANNEL_COLORS = ['#0f766e', '#2563eb', '#f59e0b', '#8b5cf6', '#ec4899', '#6b7280'];
  const DEFAULT_SALE_CHANNEL = 'Presencial';

  const tabs = Array.from(document.querySelectorAll('[data-tab]'));
  const screens = Array.from(document.querySelectorAll('[data-screen]'));

  const productForm = document.getElementById('productForm');
  const productNameInput = document.getElementById('productName');
  const productCostInput = document.getElementById('productCost');
  const productSuggestedInput = document.getElementById('productSuggested');
  const productCategoryInput = document.getElementById('productCategory');
  const productsTableBody = document.getElementById('productsTableBody');

  const saleForm = document.getElementById('saleForm');
  const saleProductSelect = document.getElementById('saleProduct');
  const saleQuantityInput = document.getElementById('saleQuantity');
  const salePriceInput = document.getElementById('salePrice');
  const saleCostPreviewInput = document.getElementById('saleCostPreview');
  const saleExpenseInput = document.getElementById('saleExpense');
  const saleNotesInput = document.getElementById('saleNotes');
  const saleChannelInput = document.getElementById('saleChannel');

  const salesTableBody = document.getElementById('salesTableBody');
  const salesByChannelTableBody = document.getElementById('salesByChannelTableBody');
  const salesChannelPie = document.getElementById('salesChannelPie');
  const salesChannelLegend = document.getElementById('salesChannelLegend');
  const clearSalesBtn = document.getElementById('clearSales');
  const printProductsReportBtn = document.getElementById('printProductsReport');
  const printPurchasesReportBtn = document.getElementById('printPurchasesReport');
  const printPartnersReportBtn = document.getElementById('printPartnersReport');
  const printDashboardReportBtn = document.getElementById('printDashboardReport');

  const filterStartDateInput = document.getElementById('filterStartDate');
  const filterEndDateInput = document.getElementById('filterEndDate');
  const filterSaleChannelInput = document.getElementById('filterSaleChannel');
  const applyFiltersBtn = document.getElementById('applyFilters');
  const clearFiltersBtn = document.getElementById('clearFilters');
  const exportCsvBtn = document.getElementById('exportCsv');
  const printBtn = document.getElementById('printReport');

  const dashboardFilterStartDateInput = document.getElementById('dashboardFilterStartDate');
  const dashboardFilterEndDateInput = document.getElementById('dashboardFilterEndDate');
  const dashboardFilterSaleChannelInput = document.getElementById('dashboardFilterSaleChannel');
  const dashboardApplyFiltersBtn = document.getElementById('dashboardApplyFilters');
  const dashboardClearFiltersBtn = document.getElementById('dashboardClearFilters');

  const kpiRevenue = document.getElementById('kpiRevenue');
  const kpiCost = document.getElementById('kpiCost');
  const kpiExpenses = document.getElementById('kpiExpenses');
  const kpiNetProfit = document.getElementById('kpiNetProfit');
  const kpiMargin = document.getElementById('kpiMargin');
  const kpiPurchases = document.getElementById('kpiPurchases');
  const kpiRealProfit = document.getElementById('kpiRealProfit');
  const kpiWithdrawals = document.getElementById('kpiWithdrawals');
  const kpiDistributions = document.getElementById('kpiDistributions');
  const kpiCashBalance = document.getElementById('kpiCashBalance');
  const cashTrafficLight = document.getElementById('cashTrafficLight');
  const dashKpiRevenue = document.getElementById('dashKpiRevenue');
  const dashKpiOperational = document.getElementById('dashKpiOperational');
  const dashKpiCash = document.getElementById('dashKpiCash');
  const dashKpiTicket = document.getElementById('dashKpiTicket');
  const dashDonutChart = document.getElementById('dashDonutChart');
  const dashDonutLegend = document.getElementById('dashDonutLegend');
  const dashTrendChart = document.getElementById('dashTrendChart');
  const dashChannelBarChart = document.getElementById('dashChannelBarChart');
  const dashFlowChart = document.getElementById('dashFlowChart');
  const dashTopProductsChart = document.getElementById('dashTopProductsChart');
  const dashTicketTrendChart = document.getElementById('dashTicketTrendChart');

  const purchaseForm = document.getElementById('purchaseForm');
  const purchaseDateInput = document.getElementById('purchaseDate');
  const purchaseTypeInput = document.getElementById('purchaseType');
  const purchaseItemInput = document.getElementById('purchaseItem');
  const purchaseQuantityInput = document.getElementById('purchaseQuantity');
  const purchaseTotalInput = document.getElementById('purchaseTotal');
  const purchaseSupplierInput = document.getElementById('purchaseSupplier');
  const purchaseNotesInput = document.getElementById('purchaseNotes');
  const purchasesTableBody = document.getElementById('purchasesTableBody');
  const clearPurchasesBtn = document.getElementById('clearPurchases');

  const withdrawalForm = document.getElementById('withdrawalForm');
  const withdrawalDateInput = document.getElementById('withdrawalDate');
  const withdrawalTypeInput = document.getElementById('withdrawalType');
  const withdrawalAmountInput = document.getElementById('withdrawalAmount');
  const withdrawalNotesInput = document.getElementById('withdrawalNotes');
  const withdrawalsTableBody = document.getElementById('withdrawalsTableBody');
  const clearWithdrawalsBtn = document.getElementById('clearWithdrawals');

  const partnerForm = document.getElementById('partnerForm');
  const partnerGoalForm = document.getElementById('partnerGoalForm');
  const goalAdoniasInput = document.getElementById('goalAdoniasInput');
  const goalZaineInput = document.getElementById('goalZaineInput');
  const goalMayzaInput = document.getElementById('goalMayzaInput');
  const partnerNameInput = document.getElementById('partnerName');
  const partnerAmountInput = document.getElementById('partnerAmount');
  const partnerNotesInput = document.getElementById('partnerNotes');
  const partnerCurrentCycleInfo = document.getElementById('partnerCurrentCycleInfo');
  const partnerMotivationMessage = document.getElementById('partnerMotivationMessage');
  const partnerCycleSelect = document.getElementById('partnerCycleSelect');
  const partnersTableBody = document.getElementById('partnersTableBody');
  const clearPartnerContributionsBtn = document.getElementById('clearPartnerContributions');
  const partnerKpiProfit = document.getElementById('partnerKpiProfit');
  const partnerKpiDistributed = document.getElementById('partnerKpiDistributed');
  const partnerKpiBalance = document.getElementById('partnerKpiBalance');

  let products = [];
  let sales = [];
  let purchases = [];
  let withdrawals = [];
  let partnerContributions = [];
  let partnerGoals = { Adonias: 3000, Zaine: 3000, Mayza: 3000 };
  let selectedPartnerCycle = '';

  function toMoney(value) {
    return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function toPercent(value) {
    return Number(value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
  }

  function formatDateTime(iso) {
    return new Date(iso).toLocaleString('pt-BR');
  }

  function formatDateOnly(value) {
    if (!value) return '-';
    const asDate = new Date(value.length === 10 ? value + 'T00:00:00' : value);
    if (Number.isNaN(asDate.getTime())) return '-';
    return asDate.toLocaleDateString('pt-BR');
  }

  function normalizeSaleChannel(value) {
    return SALE_CHANNELS.includes(value) ? value : DEFAULT_SALE_CHANNEL;
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function syncDashboardFiltersFromCash() {
    if (!dashboardFilterStartDateInput || !dashboardFilterEndDateInput || !dashboardFilterSaleChannelInput) return;
    dashboardFilterStartDateInput.value = filterStartDateInput.value;
    dashboardFilterEndDateInput.value = filterEndDateInput.value;
    dashboardFilterSaleChannelInput.value = filterSaleChannelInput ? filterSaleChannelInput.value : '';
  }

  function applyDashboardFiltersToCash() {
    if (!dashboardFilterStartDateInput || !dashboardFilterEndDateInput || !dashboardFilterSaleChannelInput) return;
    filterStartDateInput.value = dashboardFilterStartDateInput.value;
    filterEndDateInput.value = dashboardFilterEndDateInput.value;
    if (filterSaleChannelInput) filterSaleChannelInput.value = dashboardFilterSaleChannelInput.value;
  }

  function getPeriodKey(isoDate, mode) {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return '';
    if (mode === 'day') {
      return date.toISOString().slice(0, 10);
    }
    if (mode === 'week') {
      const d = new Date(date);
      const day = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - day);
      return d.toISOString().slice(0, 10);
    }
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
  }

  function getCurrentPeriodMode() {
    const start = filterStartDateInput.value;
    const end = filterEndDateInput.value;
    if (!start || !end) return 'month';
    const diffDays = Math.max(1, Math.ceil((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)));
    if (diffDays <= 45) return 'day';
    if (diffDays <= 180) return 'week';
    return 'month';
  }

  function getCanvasContext(canvas) {
    if (!canvas) return null;
    const ratio = window.devicePixelRatio || 1;
    const cssWidth = Math.max(280, canvas.clientWidth || 320);
    const cssHeight = Number(canvas.getAttribute('height') || 260);
    canvas.width = Math.floor(cssWidth * ratio);
    canvas.height = Math.floor(cssHeight * ratio);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx: ctx, width: cssWidth, height: cssHeight };
  }

  function clearCanvas(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }

  function drawEmptyCanvas(canvas, message) {
    const canvasCtx = getCanvasContext(canvas);
    if (!canvasCtx) return;
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#64748b';
    ctx.font = '14px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText(message, width / 2, height / 2);
  }

  function toCycleKeyFromDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return year + '-' + month;
  }

  function toCycleKeyFromIso(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return toCycleKeyFromDate(new Date());
    return toCycleKeyFromDate(date);
  }

  function getCurrentCycleKey() {
    return toCycleKeyFromDate(new Date());
  }

  function formatCycleLabel(cycleKey) {
    const parts = String(cycleKey).split('-');
    if (parts.length !== 2) return cycleKey;
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const date = new Date(year, month, 1);
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  }

  function getDaysUntilNextMonth() {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const diffMs = nextMonth.getTime() - now.getTime();
    return Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

  function parseJsonList(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      localStorage.removeItem(key);
      return [];
    }
  }

  function saveProducts() {
    localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
  }

  function saveSales() {
    localStorage.setItem(STORAGE_SALES, JSON.stringify(sales));
  }

  function savePurchases() {
    localStorage.setItem(STORAGE_PURCHASES, JSON.stringify(purchases));
  }

  function saveWithdrawals() {
    localStorage.setItem(STORAGE_WITHDRAWALS, JSON.stringify(withdrawals));
  }

  function loadData() {
    products = parseJsonList(STORAGE_PRODUCTS);
    sales = parseJsonList(STORAGE_SALES);
    let migratedSales = false;
    sales = sales.map(function (item) {
      const normalized = Object.assign({}, item);
      const channel = normalizeSaleChannel(normalized.saleChannel);
      if (normalized.saleChannel !== channel) {
        normalized.saleChannel = channel;
        migratedSales = true;
      }
      return normalized;
    });
    if (migratedSales) saveSales();
    purchases = parseJsonList(STORAGE_PURCHASES);
    withdrawals = parseJsonList(STORAGE_WITHDRAWALS);
    partnerContributions = parseJsonList(STORAGE_PARTNER_CONTRIBUTIONS);
    let migratedContrib = false;
    partnerContributions = partnerContributions.map(function (item) {
      const normalized = Object.assign({}, item);
      if (!normalized.createdAt) {
        normalized.createdAt = new Date().toISOString();
        migratedContrib = true;
      }
      if (!normalized.cycleKey) {
        normalized.cycleKey = toCycleKeyFromIso(normalized.createdAt);
        migratedContrib = true;
      }
      return normalized;
    });
    if (migratedContrib) savePartnerContributions();
    const goalData = parseJsonList(STORAGE_PARTNER_GOALS);
    if (goalData.length === 1 && goalData[0] && typeof goalData[0] === 'object') {
      partnerGoals = {
        Adonias: Number(goalData[0].Adonias || 0),
        Zaine: Number(goalData[0].Zaine || 0),
        Mayza: Number(goalData[0].Mayza || 0)
      };
    }
    goalAdoniasInput.value = partnerGoals.Adonias;
    goalZaineInput.value = partnerGoals.Zaine;
    goalMayzaInput.value = partnerGoals.Mayza;
    if (purchaseDateInput) purchaseDateInput.value = new Date().toISOString().slice(0, 10);
    if (withdrawalDateInput) withdrawalDateInput.value = new Date().toISOString().slice(0, 10);
    if (saleChannelInput) saleChannelInput.value = DEFAULT_SALE_CHANNEL;
    selectedPartnerCycle = getCurrentCycleKey();
  }

  function savePartnerContributions() {
    localStorage.setItem(STORAGE_PARTNER_CONTRIBUTIONS, JSON.stringify(partnerContributions));
  }

  function savePartnerGoals() {
    localStorage.setItem(STORAGE_PARTNER_GOALS, JSON.stringify([partnerGoals]));
  }

  function getActiveTabName() {
    const activeTab = tabs.find(function (tab) { return tab.classList.contains('is-active'); });
    return activeTab ? activeTab.getAttribute('data-tab') : 'cash';
  }

  function printScreen(screenName) {
    const previousTab = getActiveTabName();
    document.body.setAttribute('data-print-screen', screenName);
    setActiveTab(screenName);
    window.print();
    setTimeout(function () {
      document.body.removeAttribute('data-print-screen');
      setActiveTab(previousTab);
    }, 100);
  }

  function setActiveTab(tabName) {
    tabs.forEach(function (tab) {
      const active = tab.getAttribute('data-tab') === tabName;
      tab.classList.toggle('is-active', active);
    });

    screens.forEach(function (screen) {
      const active = screen.getAttribute('data-screen') === tabName;
      screen.classList.toggle('is-active', active);
    });
  }

  function bindTabs() {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setActiveTab(tab.getAttribute('data-tab'));
        if (tab.getAttribute('data-tab') === 'dashboard' || tab.getAttribute('data-tab') === 'cash') {
          refreshCash();
        }
      });
    });
  }

  function renderProductsTable() {
    if (!products.length) {
      productsTableBody.innerHTML = '<tr><td colspan="5">Nenhum produto cadastrado.</td></tr>';
      return;
    }

    productsTableBody.innerHTML = products.map(function (item) {
      return '<tr>' +
        '<td>' + escapeHtml(item.name) + '</td>' +
        '<td>' + toMoney(item.costPrice) + '</td>' +
        '<td>' + toMoney(item.suggestedPrice) + '</td>' +
        '<td>' + escapeHtml(item.category || '-') + '</td>' +
        '<td class="no-print"><button type="button" data-delete-product="' + item.id + '">Excluir</button></td>' +
      '</tr>';
    }).join('');
  }

  function renderProductSelect() {
    const currentValue = saleProductSelect.value;
    const options = ['<option value="">Selecione um produto</option>'].concat(
      products.map(function (item) {
        return '<option value="' + item.id + '">' + escapeHtml(item.name) + '</option>';
      })
    );

    saleProductSelect.innerHTML = options.join('');
    if (products.some(function (p) { return p.id === currentValue; })) {
      saleProductSelect.value = currentValue;
    } else {
      saleCostPreviewInput.value = '';
      salePriceInput.value = '';
    }
  }

  function getSelectedProduct() {
    const id = saleProductSelect.value;
    return products.find(function (item) { return item.id === id; }) || null;
  }

  function updateSaleProductPreview() {
    const product = getSelectedProduct();
    if (!product) {
      saleCostPreviewInput.value = '';
      salePriceInput.value = '';
      return;
    }

    saleCostPreviewInput.value = Number(product.costPrice).toFixed(2);
    salePriceInput.value = Number(product.suggestedPrice || product.costPrice).toFixed(2);
  }

  function computeSale(costPrice, salePrice, quantity, expense) {
    const totalCost = costPrice * quantity;
    const revenue = salePrice * quantity;

    // Margem (%) = ((Preco - Custo) / Preco) * 100 com protecao de divisao por zero.
    const margin = salePrice > 0 ? ((salePrice - costPrice) / salePrice) * 100 : 0;

    // Lucro liquido = Receita - Custo Total - Despesa variavel.
    const netProfit = revenue - totalCost - expense;

    return { totalCost, revenue, margin, netProfit };
  }

  function getFilteredSales() {
    const start = filterStartDateInput.value;
    const end = filterEndDateInput.value;
    const channel = filterSaleChannelInput ? filterSaleChannelInput.value : '';

    return sales.filter(function (item) {
      const onlyDate = item.createdAt.slice(0, 10);
      if (start && onlyDate < start) return false;
      if (end && onlyDate > end) return false;
      if (channel && normalizeSaleChannel(item.saleChannel) !== channel) return false;
      return true;
    });
  }

  function getFilteredPurchases() {
    const start = filterStartDateInput.value;
    const end = filterEndDateInput.value;

    return purchases.filter(function (item) {
      const onlyDate = String(item.purchaseDate || '').slice(0, 10);
      if (start && onlyDate < start) return false;
      if (end && onlyDate > end) return false;
      return true;
    });
  }

  function getFilteredWithdrawals() {
    const start = filterStartDateInput.value;
    const end = filterEndDateInput.value;

    return withdrawals.filter(function (item) {
      const onlyDate = String(item.withdrawalDate || '').slice(0, 10);
      if (start && onlyDate < start) return false;
      if (end && onlyDate > end) return false;
      return true;
    });
  }

  function getFilteredPartnerContributions() {
    const start = filterStartDateInput.value;
    const end = filterEndDateInput.value;

    return partnerContributions.filter(function (item) {
      const onlyDate = String(item.createdAt || '').slice(0, 10);
      if (start && onlyDate < start) return false;
      if (end && onlyDate > end) return false;
      return true;
    });
  }

  function renderSalesTable(list) {
    if (!list.length) {
      salesTableBody.innerHTML = '<tr><td colspan="10">Nenhuma venda no período selecionado.</td></tr>';
      return;
    }

    salesTableBody.innerHTML = list.map(function (item) {
      return '<tr>' +
        '<td>' + formatDateTime(item.createdAt) + '</td>' +
        '<td>' + escapeHtml(item.productName) + '</td>' +
        '<td>' + escapeHtml(normalizeSaleChannel(item.saleChannel)) + '</td>' +
        '<td>' + item.quantity + '</td>' +
        '<td>' + toMoney(item.costPrice) + '</td>' +
        '<td>' + toMoney(item.salePrice) + '</td>' +
        '<td>' + toMoney(item.revenue) + '</td>' +
        '<td>' + toPercent(item.margin) + '</td>' +
        '<td>' + toMoney(item.netProfit) + '</td>' +
        '<td class="no-print"><button type="button" data-delete-sale="' + item.id + '">Excluir</button></td>' +
      '</tr>';
    }).join('');
  }

  function renderKpis(list, purchasesList, withdrawalsList, distributionsList) {
    const totals = list.reduce(function (acc, item) {
      acc.revenue += item.revenue;
      acc.cost += item.totalCost;
      acc.expenses += item.expense;
      acc.netProfit += item.netProfit;
      return acc;
    }, { revenue: 0, cost: 0, expenses: 0, netProfit: 0 });
    const purchasesTotal = purchasesList.reduce(function (acc, item) {
      return acc + Number(item.total || 0);
    }, 0);
    const withdrawalsTotal = withdrawalsList.reduce(function (acc, item) {
      return acc + Number(item.amount || 0);
    }, 0);
    const distributionsTotal = distributionsList.reduce(function (acc, item) {
      return acc + Number(item.amount || 0);
    }, 0);
    const operationalProfit = totals.netProfit - purchasesTotal;
    const cashBalance = operationalProfit - withdrawalsTotal - distributionsTotal;

    const overallMargin = totals.revenue > 0 ? ((totals.revenue - totals.cost) / totals.revenue) * 100 : 0;

    kpiRevenue.textContent = toMoney(totals.revenue);
    kpiCost.textContent = toMoney(totals.cost);
    kpiExpenses.textContent = toMoney(totals.expenses);
    kpiNetProfit.textContent = toMoney(totals.netProfit);
    kpiMargin.textContent = toPercent(overallMargin);
    if (kpiPurchases) kpiPurchases.textContent = toMoney(purchasesTotal);
    if (kpiRealProfit) kpiRealProfit.textContent = toMoney(operationalProfit);
    if (kpiWithdrawals) kpiWithdrawals.textContent = toMoney(withdrawalsTotal);
    if (kpiDistributions) kpiDistributions.textContent = toMoney(distributionsTotal);
    if (kpiCashBalance) kpiCashBalance.textContent = toMoney(cashBalance);
    return {
      operationalProfit: operationalProfit,
      cashBalance: cashBalance,
      revenue: totals.revenue
    };
  }

  function renderCashTrafficLight(summary) {
    if (!cashTrafficLight) return;
    if (!summary || summary.revenue === 0) {
      cashTrafficLight.className = 'traffic-light neutral';
      cashTrafficLight.textContent = 'Farol financeiro aguardando dados do período.';
      return;
    }

    if (summary.operationalProfit <= 0) {
      cashTrafficLight.className = 'traffic-light red';
      cashTrafficLight.textContent = 'Vermelho: operação negativa no período. Prioridade é aumentar margem e reduzir custos.';
      return;
    }

    if (summary.cashBalance <= 0) {
      cashTrafficLight.className = 'traffic-light yellow';
      cashTrafficLight.textContent = 'Amarelo: operação positiva, mas saídas/distribuições consumiram o caixa.';
      return;
    }

    cashTrafficLight.className = 'traffic-light green';
    cashTrafficLight.textContent = 'Verde: operação e caixa positivos. Cenário saudável para crescer com controle.';
  }

  function summarizeSalesByChannel(list) {
    const grouped = {};
    SALE_CHANNELS.forEach(function (channel) {
      grouped[channel] = { channel: channel, quantity: 0, revenue: 0, netProfit: 0 };
    });

    list.forEach(function (item) {
      const channel = normalizeSaleChannel(item.saleChannel);
      if (!grouped[channel]) {
        grouped[channel] = { channel: channel, quantity: 0, revenue: 0, netProfit: 0 };
      }
      grouped[channel].quantity += Number(item.quantity || 0);
      grouped[channel].revenue += Number(item.revenue || 0);
      grouped[channel].netProfit += Number(item.netProfit || 0);
    });

    return Object.keys(grouped).map(function (key) {
      return grouped[key];
    }).filter(function (item) {
      return item.quantity > 0 || item.revenue > 0 || item.netProfit !== 0;
    });
  }

  function renderSalesByChannelTable(rows, totalRevenue) {
    if (!rows.length) {
      salesByChannelTableBody.innerHTML = '<tr><td colspan="5">Sem dados no período.</td></tr>';
      return;
    }

    salesByChannelTableBody.innerHTML = rows.map(function (item) {
      const share = totalRevenue > 0 ? (item.revenue / totalRevenue) * 100 : 0;
      return '<tr>' +
        '<td>' + item.channel + '</td>' +
        '<td>' + Number(item.quantity).toLocaleString('pt-BR') + '</td>' +
        '<td>' + toMoney(item.revenue) + '</td>' +
        '<td>' + toMoney(item.netProfit) + '</td>' +
        '<td>' + toPercent(share) + '</td>' +
      '</tr>';
    }).join('');
  }

  function renderSalesChannelPie(rows, totalRevenue) {
    if (!salesChannelPie || !salesChannelLegend) return;

    if (!rows.length || totalRevenue <= 0) {
      salesChannelPie.innerHTML =
        '<circle cx="21" cy="21" r="15.915" fill="none" stroke="#e2e8f0" stroke-width="6"></circle>' +
        '<text x="21" y="21" text-anchor="middle" dominant-baseline="middle" class="pie-center-text">0%</text>';
      salesChannelLegend.innerHTML = '<li>Sem dados para o período selecionado.</li>';
      return;
    }

    let offset = 0;
    const slices = rows.map(function (item, index) {
      const share = (item.revenue / totalRevenue) * 100;
      const dasharray = share.toFixed(2) + ' ' + (100 - share).toFixed(2);
      const color = SALE_CHANNEL_COLORS[index % SALE_CHANNEL_COLORS.length];
      const slice =
        '<circle cx="21" cy="21" r="15.915" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="butt" stroke-dasharray="' + dasharray + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 21 21)"></circle>';
      offset += share;
      return { slice: slice, color: color, share: share, channel: item.channel, revenue: item.revenue };
    });

    salesChannelPie.innerHTML =
      '<circle cx="21" cy="21" r="15.915" fill="none" stroke="#e2e8f0" stroke-width="6"></circle>' +
      slices.map(function (item) { return item.slice; }).join('') +
      '<text x="21" y="21" text-anchor="middle" dominant-baseline="middle" class="pie-center-text">100%</text>';

    salesChannelLegend.innerHTML = slices.map(function (item) {
      return '<li><span class="dot" style="background:' + item.color + ';"></span>' + item.channel + ' - ' + toPercent(item.share) + ' (' + toMoney(item.revenue) + ')</li>';
    }).join('');
  }

  function drawAxisAndGrid(ctx, width, height, minValue, maxValue) {
    const left = 42;
    const right = width - 12;
    const top = 16;
    const bottom = height - 28;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const y = top + ((bottom - top) * i / 4);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '11px Segoe UI';
    ctx.textAlign = 'right';
    for (let j = 0; j <= 4; j += 1) {
      const val = maxValue - ((maxValue - minValue) * j / 4);
      const yLabel = top + ((bottom - top) * j / 4) + 3;
      ctx.fillText((val / 1000 >= 1 ? (val / 1000).toFixed(1) + 'k' : Math.round(val).toString()), left - 6, yLabel);
    }
    return { left: left, right: right, top: top, bottom: bottom };
  }

  function renderLineChartCanvas(canvas, labels, series) {
    if (!canvas) return;
    if (!labels.length || !series.length) {
      drawEmptyCanvas(canvas, 'Sem dados para este período');
      return;
    }
    const canvasCtx = getCanvasContext(canvas);
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);

    const values = [];
    series.forEach(function (line) { values.push.apply(values, line.values); });
    let min = Math.min.apply(null, values);
    let max = Math.max.apply(null, values);
    if (min === max) {
      max += 1;
      min -= 1;
    }
    min = Math.min(0, min);

    const axis = drawAxisAndGrid(ctx, width, height, min, max);
    const stepX = labels.length > 1 ? (axis.right - axis.left) / (labels.length - 1) : 0;
    const valueToY = function (v) {
      return axis.bottom - ((v - min) / (max - min)) * (axis.bottom - axis.top);
    };

    series.forEach(function (line) {
      ctx.strokeStyle = line.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      line.values.forEach(function (v, i) {
        const x = axis.left + (stepX * i);
        const y = valueToY(v);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    ctx.fillStyle = '#475569';
    ctx.font = '11px Segoe UI';
    ctx.textAlign = 'center';
    if (labels.length === 1) {
      ctx.fillText(labels[0], axis.left, height - 8);
    } else {
      const mid = Math.floor((labels.length - 1) / 2);
      ctx.fillText(labels[0], axis.left, height - 8);
      ctx.fillText(labels[mid], axis.left + (stepX * mid), height - 8);
      ctx.fillText(labels[labels.length - 1], axis.right, height - 8);
    }

    let legendX = axis.left;
    series.forEach(function (line) {
      ctx.fillStyle = line.color;
      ctx.fillRect(legendX, 4, 10, 10);
      ctx.fillStyle = '#334155';
      ctx.font = '11px Segoe UI';
      ctx.textAlign = 'left';
      ctx.fillText(line.label, legendX + 14, 13);
      legendX += Math.min(140, 18 + (line.label.length * 7));
    });
  }

  function renderChannelBarChart(canvas, rows) {
    if (!canvas) return;
    if (!rows.length) {
      drawEmptyCanvas(canvas, 'Sem dados por canal');
      return;
    }
    const canvasCtx = getCanvasContext(canvas);
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);

    const axis = drawAxisAndGrid(ctx, width, height, 0, Math.max(1, Math.max.apply(null, rows.map(function (r) { return Math.max(r.revenue, r.netProfit); }))));
    const groupWidth = (axis.right - axis.left) / rows.length;
    rows.forEach(function (row, idx) {
      const centerX = axis.left + (groupWidth * idx) + (groupWidth / 2);
      const revenueH = ((row.revenue - 0) / (Math.max(1, Math.max.apply(null, rows.map(function (r) { return Math.max(r.revenue, r.netProfit); }))) - 0)) * (axis.bottom - axis.top);
      const profitH = ((Math.max(0, row.netProfit) - 0) / (Math.max(1, Math.max.apply(null, rows.map(function (r) { return Math.max(r.revenue, r.netProfit); }))) - 0)) * (axis.bottom - axis.top);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(centerX - 14, axis.bottom - revenueH, 10, revenueH);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(centerX + 4, axis.bottom - profitH, 10, profitH);
      ctx.fillStyle = '#475569';
      ctx.font = '10px Segoe UI';
      ctx.textAlign = 'center';
      ctx.fillText(row.channel.slice(0, 10), centerX, height - 8);
    });
  }

  function renderDualBarTimeline(canvas, labels, entries, exits) {
    if (!canvas) return;
    if (!labels.length) {
      drawEmptyCanvas(canvas, 'Sem dados de fluxo');
      return;
    }
    const maxValue = Math.max(1, Math.max.apply(null, entries.concat(exits)));
    const canvasCtx = getCanvasContext(canvas);
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);
    const axis = drawAxisAndGrid(ctx, width, height, 0, maxValue);
    const groupWidth = (axis.right - axis.left) / labels.length;

    labels.forEach(function (_, idx) {
      const baseX = axis.left + (groupWidth * idx) + (groupWidth * 0.2);
      const w = Math.max(4, groupWidth * 0.25);
      const entH = (entries[idx] / maxValue) * (axis.bottom - axis.top);
      const outH = (exits[idx] / maxValue) * (axis.bottom - axis.top);
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(baseX, axis.bottom - entH, w, entH);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(baseX + w + 3, axis.bottom - outH, w, outH);
    });
  }

  function renderHorizontalBarChart(canvas, rows, emptyMessage) {
    if (!canvas) return;
    if (!rows.length) {
      drawEmptyCanvas(canvas, emptyMessage || 'Sem dados');
      return;
    }
    const canvasCtx = getCanvasContext(canvas);
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);
    const left = 115;
    const right = width - 20;
    const top = 24;
    const rowHeight = Math.max(26, (height - top - 12) / rows.length);
    const maxValue = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.value; })));
    rows.forEach(function (row, idx) {
      const y = top + (idx * rowHeight);
      const barW = ((right - left) * row.value) / maxValue;
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(left, y, barW, rowHeight - 10);
      ctx.fillStyle = '#334155';
      ctx.font = '11px Segoe UI';
      ctx.textAlign = 'right';
      ctx.fillText(row.label.slice(0, 20), left - 6, y + ((rowHeight - 10) / 2) + 4);
      ctx.textAlign = 'left';
      ctx.fillText(toMoney(row.value), left + barW + 5, y + ((rowHeight - 10) / 2) + 4);
    });
  }

  function renderDashboardDonut(rows, totalRevenue) {
    if (!dashDonutChart || !dashDonutLegend) return;
    if (!rows.length || totalRevenue <= 0) {
      drawEmptyCanvas(dashDonutChart, 'Sem vendas no período');
      dashDonutLegend.innerHTML = '<li>Sem dados para o período selecionado.</li>';
      return;
    }
    const canvasCtx = getCanvasContext(dashDonutChart);
    const ctx = canvasCtx.ctx;
    const width = canvasCtx.width;
    const height = canvasCtx.height;
    clearCanvas(ctx, width, height);
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.32;
    const inner = radius * 0.58;
    let start = -Math.PI / 2;
    const legendRows = [];
    rows.forEach(function (row, idx) {
      const val = row.revenue / totalRevenue;
      const end = start + (Math.PI * 2 * val);
      const color = SALE_CHANNEL_COLORS[idx % SALE_CHANNEL_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      legendRows.push('<li><span class="dot" style="background:' + color + ';"></span>' + row.channel + ' - ' + toPercent(val * 100) + '</li>');
      start = end;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 14px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText('Vendas', cx, cy - 4);
    ctx.font = '12px Segoe UI';
    ctx.fillText(toMoney(totalRevenue), cx, cy + 14);
    dashDonutLegend.innerHTML = legendRows.join('');
  }

  function buildDashboardTimeline(filteredSales, filteredPurchases, filteredWithdrawals, filteredDistributions, mode) {
    const buckets = {};
    const productMap = {};
    function ensure(key) {
      if (!buckets[key]) {
        buckets[key] = { revenue: 0, netProfit: 0, expenses: 0, purchases: 0, withdrawals: 0, distributions: 0, countSales: 0 };
      }
      return buckets[key];
    }
    filteredSales.forEach(function (item) {
      const key = getPeriodKey(item.createdAt, mode);
      if (!key) return;
      const bucket = ensure(key);
      bucket.revenue += Number(item.revenue || 0);
      bucket.netProfit += Number(item.netProfit || 0);
      bucket.expenses += Number(item.expense || 0);
      bucket.countSales += 1;
      const pname = item.productName || 'Sem nome';
      productMap[pname] = (productMap[pname] || 0) + Number(item.revenue || 0);
    });
    filteredPurchases.forEach(function (item) {
      const key = getPeriodKey(item.purchaseDate, mode);
      if (!key) return;
      ensure(key).purchases += Number(item.total || 0);
    });
    filteredWithdrawals.forEach(function (item) {
      const key = getPeriodKey(item.withdrawalDate, mode);
      if (!key) return;
      ensure(key).withdrawals += Number(item.amount || 0);
    });
    filteredDistributions.forEach(function (item) {
      const key = getPeriodKey(item.createdAt, mode);
      if (!key) return;
      ensure(key).distributions += Number(item.amount || 0);
    });
    const keys = Object.keys(buckets).sort();
    const labels = keys;
    const revenue = keys.map(function (k) { return buckets[k].revenue; });
    const operational = keys.map(function (k) { return buckets[k].netProfit - buckets[k].purchases; });
    const cash = keys.map(function (k) { return (buckets[k].netProfit - buckets[k].purchases - buckets[k].withdrawals - buckets[k].distributions); });
    const entries = keys.map(function (k) { return buckets[k].revenue; });
    const exits = keys.map(function (k) { return buckets[k].purchases + buckets[k].withdrawals + buckets[k].distributions + buckets[k].expenses; });
    const ticket = keys.map(function (k) {
      return buckets[k].countSales > 0 ? buckets[k].revenue / buckets[k].countSales : 0;
    });
    const topProducts = Object.keys(productMap).map(function (name) {
      return { label: name, value: productMap[name] };
    }).sort(function (a, b) {
      return b.value - a.value;
    }).slice(0, 5);
    return { labels: labels, revenue: revenue, operational: operational, cash: cash, entries: entries, exits: exits, ticket: ticket, topProducts: topProducts };
  }

  function renderDashboard(filteredSales, filteredPurchases, filteredWithdrawals, filteredDistributions) {
    if (!dashKpiRevenue) return;
    const totalRevenue = filteredSales.reduce(function (acc, item) { return acc + Number(item.revenue || 0); }, 0);
    const totalNetProfit = filteredSales.reduce(function (acc, item) { return acc + Number(item.netProfit || 0); }, 0);
    const totalPurchases = filteredPurchases.reduce(function (acc, item) { return acc + Number(item.total || 0); }, 0);
    const totalWithdrawals = filteredWithdrawals.reduce(function (acc, item) { return acc + Number(item.amount || 0); }, 0);
    const totalDistributions = filteredDistributions.reduce(function (acc, item) { return acc + Number(item.amount || 0); }, 0);
    const operational = totalNetProfit - totalPurchases;
    const cash = operational - totalWithdrawals - totalDistributions;
    const ticket = filteredSales.length > 0 ? totalRevenue / filteredSales.length : 0;

    dashKpiRevenue.textContent = toMoney(totalRevenue);
    dashKpiOperational.textContent = toMoney(operational);
    dashKpiCash.textContent = toMoney(cash);
    dashKpiTicket.textContent = toMoney(ticket);

    const byChannel = summarizeSalesByChannel(filteredSales);
    renderDashboardDonut(byChannel, totalRevenue);
    renderChannelBarChart(dashChannelBarChart, byChannel);

    const timeline = buildDashboardTimeline(filteredSales, filteredPurchases, filteredWithdrawals, filteredDistributions, getCurrentPeriodMode());
    renderLineChartCanvas(dashTrendChart, timeline.labels, [
      { label: 'Receita', color: '#2563eb', values: timeline.revenue },
      { label: 'Operacional', color: '#16a34a', values: timeline.operational },
      { label: 'Saldo', color: '#f59e0b', values: timeline.cash }
    ]);
    renderDualBarTimeline(dashFlowChart, timeline.labels, timeline.entries, timeline.exits);
    renderHorizontalBarChart(dashTopProductsChart, timeline.topProducts, 'Sem produtos no período');
    renderLineChartCanvas(dashTicketTrendChart, timeline.labels, [
      { label: 'Ticket Médio', color: '#7c3aed', values: timeline.ticket }
    ]);
  }

  function renderPurchasesTable() {
    if (!purchases.length) {
      purchasesTableBody.innerHTML = '<tr><td colspan="8">Nenhuma compra cadastrada.</td></tr>';
      return;
    }

    purchasesTableBody.innerHTML = purchases.map(function (item) {
      return '<tr>' +
        '<td>' + formatDateOnly(item.purchaseDate) + '</td>' +
        '<td>' + escapeHtml(item.type) + '</td>' +
        '<td>' + escapeHtml(item.item) + '</td>' +
        '<td>' + Number(item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + '</td>' +
        '<td>' + toMoney(item.total) + '</td>' +
        '<td>' + escapeHtml(item.supplier || '-') + '</td>' +
        '<td>' + escapeHtml(item.notes || '-') + '</td>' +
        '<td class="no-print"><button type="button" data-delete-purchase="' + item.id + '">Excluir</button></td>' +
      '</tr>';
    }).join('');
  }

  function renderWithdrawalsTable() {
    if (!withdrawals.length) {
      withdrawalsTableBody.innerHTML = '<tr><td colspan="5">Nenhuma saída cadastrada.</td></tr>';
      return;
    }

    withdrawalsTableBody.innerHTML = withdrawals.map(function (item) {
      return '<tr>' +
        '<td>' + formatDateOnly(item.withdrawalDate) + '</td>' +
        '<td>' + escapeHtml(item.type) + '</td>' +
        '<td>' + toMoney(item.amount) + '</td>' +
        '<td>' + escapeHtml(item.notes || '-') + '</td>' +
        '<td class="no-print"><button type="button" data-delete-withdrawal="' + item.id + '">Excluir</button></td>' +
      '</tr>';
    }).join('');
  }

  function getPartnerTotal(partner, cycleKey) {
    return partnerContributions.reduce(function (acc, item) {
      if (cycleKey && item.cycleKey !== cycleKey) return acc;
      return item.partner === partner ? acc + item.amount : acc;
    }, 0);
  }

  function getAvailablePartnerCycles() {
    const keys = {};
    partnerContributions.forEach(function (item) {
      if (item.cycleKey) keys[item.cycleKey] = true;
    });
    sales.forEach(function (item) {
      keys[toCycleKeyFromIso(item.createdAt)] = true;
    });
    keys[getCurrentCycleKey()] = true;
    return Object.keys(keys).sort().reverse();
  }

  function renderCurrentCycleInfo() {
    if (!partnerCurrentCycleInfo) return;
    const current = getCurrentCycleKey();
    const daysLeft = getDaysUntilNextMonth();
    partnerCurrentCycleInfo.textContent = 'Ciclo atual: ' + formatCycleLabel(current) + ' (reinicia no dia 1). Faltam ' + daysLeft + ' dia(s) para o próximo ciclo.';
  }

  function renderPartnerCycleSelect() {
    if (!partnerCycleSelect) return;
    const cycles = getAvailablePartnerCycles();
    if (!selectedPartnerCycle || !cycles.includes(selectedPartnerCycle)) {
      selectedPartnerCycle = cycles[0] || getCurrentCycleKey();
    }
    partnerCycleSelect.innerHTML = cycles.map(function (cycle) {
      return '<option value="' + cycle + '">' + formatCycleLabel(cycle) + '</option>';
    }).join('');
    partnerCycleSelect.value = selectedPartnerCycle;
  }

  function renderPartnerGoals(cycleKey) {
    PARTNERS.forEach(function (partner) {
      const total = getPartnerTotal(partner, cycleKey);
      const partnerGoal = Number(partnerGoals[partner] || 0);
      const percent = partnerGoal > 0 ? (total / partnerGoal) * 100 : 0;
      const capped = Math.max(0, Math.min(percent, 100));

      const amountNode = document.getElementById('goal' + partner + 'Amount');
      const barNode = document.getElementById('goal' + partner + 'Bar');
      const messageNode = document.getElementById('goal' + partner + 'Message');
      if (!amountNode || !barNode || !messageNode) return;

      amountNode.textContent = toMoney(total) + ' / ' + toMoney(partnerGoal);
      barNode.style.width = capped.toFixed(2) + '%';

      if (partnerGoal === 0) {
        messageNode.textContent = 'Defina uma meta para acompanhar este sócio.';
        messageNode.classList.remove('done');
      } else if (total >= partnerGoal) {
        messageNode.textContent = 'Parabéns, ' + partner + '! Meta de renda batida.';
        messageNode.classList.add('done');
      } else {
        const remaining = partnerGoal - total;
        messageNode.textContent = 'Faltam ' + toMoney(remaining) + ' para a meta.';
        messageNode.classList.remove('done');
      }
    });
  }

  function getCycleFinancials(cycleKey) {
    const totalProfit = sales.reduce(function (acc, item) {
      return toCycleKeyFromIso(item.createdAt) === cycleKey ? acc + item.netProfit : acc;
    }, 0);
    const totalDistributed = partnerContributions.reduce(function (acc, item) {
      return item.cycleKey === cycleKey ? acc + item.amount : acc;
    }, 0);
    const balance = totalProfit - totalDistributed;
    return { totalProfit, totalDistributed, balance };
  }

  function renderPartnerSummary(cycleKey) {
    const financials = getCycleFinancials(cycleKey);

    partnerKpiProfit.textContent = toMoney(financials.totalProfit);
    partnerKpiDistributed.textContent = toMoney(financials.totalDistributed);
    partnerKpiBalance.textContent = toMoney(financials.balance);
  }

  function renderPartnerMotivation() {
    if (!partnerMotivationMessage || !partnerForm) return;
    const submitButton = partnerForm.querySelector('button[type="submit"]');
    const financials = getCycleFinancials(getCurrentCycleKey());

    if (financials.balance <= 0) {
      partnerMotivationMessage.textContent = 'Sem saldo para distribuição neste ciclo. Foque em vender ao vivo e digitalmente para gerar novos ganhos.';
      partnerMotivationMessage.classList.add('warn');
      partnerMotivationMessage.classList.remove('ok');
      if (submitButton) submitButton.disabled = true;
      return;
    }

    partnerMotivationMessage.textContent = 'Saldo líquido disponível para distribuição: ' + toMoney(financials.balance) + '. Continue acelerando vendas ao vivo e no digital.';
    partnerMotivationMessage.classList.add('ok');
    partnerMotivationMessage.classList.remove('warn');
    if (submitButton) submitButton.disabled = false;
  }

  function renderPartnerTable(cycleKey) {
    const list = partnerContributions.filter(function (item) { return item.cycleKey === cycleKey; });
    if (!list.length) {
      partnersTableBody.innerHTML = '<tr><td colspan="5">Nenhuma contribuição lançada neste ciclo.</td></tr>';
      return;
    }

    partnersTableBody.innerHTML = list.map(function (item) {
      return '<tr>' +
        '<td>' + formatDateTime(item.createdAt) + '</td>' +
        '<td>' + escapeHtml(item.partner) + '</td>' +
        '<td>' + toMoney(item.amount) + '</td>' +
        '<td>' + escapeHtml(item.notes || '-') + '</td>' +
        '<td class="no-print"><button type="button" data-delete-partner-contribution="' + item.id + '">Excluir</button></td>' +
      '</tr>';
    }).join('');
  }

  function refreshPartners() {
    renderCurrentCycleInfo();
    renderPartnerCycleSelect();
    renderPartnerGoals(selectedPartnerCycle);
    renderPartnerSummary(selectedPartnerCycle);
    renderPartnerTable(selectedPartnerCycle);
    renderPartnerMotivation();
  }

  function refreshCash() {
    syncDashboardFiltersFromCash();
    const filteredSales = getFilteredSales();
    const filteredPurchases = getFilteredPurchases();
    const filteredWithdrawals = getFilteredWithdrawals();
    const filteredDistributions = getFilteredPartnerContributions();
    const byChannel = summarizeSalesByChannel(filteredSales);
    const totalRevenue = filteredSales.reduce(function (acc, item) {
      return acc + Number(item.revenue || 0);
    }, 0);
    renderSalesTable(filteredSales);
    const cashSummary = renderKpis(filteredSales, filteredPurchases, filteredWithdrawals, filteredDistributions);
    renderCashTrafficLight(cashSummary);
    renderSalesByChannelTable(byChannel, totalRevenue);
    renderSalesChannelPie(byChannel, totalRevenue);
    renderDashboard(filteredSales, filteredPurchases, filteredWithdrawals, filteredDistributions);
  }

  function refreshAll() {
    renderProductsTable();
    renderProductSelect();
    renderPurchasesTable();
    renderWithdrawalsTable();
    syncDashboardFiltersFromCash();
    refreshCash();
    refreshPartners();
  }

  productForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = productNameInput.value.trim();
    const costPrice = Number(productCostInput.value);
    const suggestedPrice = Number(productSuggestedInput.value || 0);
    const category = productCategoryInput.value.trim();

    if (!name || costPrice < 0 || suggestedPrice < 0) {
      alert('Preencha os dados do produto corretamente.');
      return;
    }

    products.unshift({
      id: Date.now().toString(),
      name: name,
      costPrice: costPrice,
      suggestedPrice: suggestedPrice,
      category: category,
      createdAt: new Date().toISOString()
    });

    saveProducts();
    productForm.reset();
    productSuggestedInput.value = 0;
    refreshAll();
  });

  saleProductSelect.addEventListener('change', updateSaleProductPreview);

  saleForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const selectedProduct = getSelectedProduct();
    if (!selectedProduct) {
      alert('Selecione um produto para lançar a venda.');
      return;
    }

    const quantity = Number(saleQuantityInput.value);
    const salePrice = Number(salePriceInput.value);
    const expense = Number(saleExpenseInput.value || 0);
    const notes = saleNotesInput.value.trim();
    const saleChannel = normalizeSaleChannel(saleChannelInput.value);

    if (!saleChannelInput.value || quantity <= 0 || salePrice < 0 || expense < 0) {
      alert('Preencha os dados da venda corretamente.');
      return;
    }

    const costPrice = Number(selectedProduct.costPrice);
    const calc = computeSale(costPrice, salePrice, quantity, expense);

    sales.unshift({
      id: Date.now().toString(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity: quantity,
      costPrice: costPrice,
      salePrice: salePrice,
      expense: expense,
      notes: notes,
      saleChannel: saleChannel,
      totalCost: calc.totalCost,
      revenue: calc.revenue,
      margin: calc.margin,
      netProfit: calc.netProfit,
      createdAt: new Date().toISOString()
    });

    saveSales();
    saleForm.reset();
    saleQuantityInput.value = 1;
    saleExpenseInput.value = 0;
    saleCostPreviewInput.value = '';
    saleChannelInput.value = DEFAULT_SALE_CHANNEL;
    refreshCash();
    setActiveTab('cash');
  });

  productsTableBody.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-delete-product]');
    if (!btn) return;

    const id = btn.getAttribute('data-delete-product');

    const productHasSale = sales.some(function (item) { return item.productId === id; });
    if (productHasSale) {
      alert('Este produto já possui vendas. Exclua as vendas primeiro.');
      return;
    }

    products = products.filter(function (item) { return item.id !== id; });
    saveProducts();
    refreshAll();
  });

  salesTableBody.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-delete-sale]');
    if (!btn) return;

    const id = btn.getAttribute('data-delete-sale');
    sales = sales.filter(function (item) { return item.id !== id; });
    saveSales();
    refreshCash();
  });

  clearSalesBtn.addEventListener('click', function () {
    if (!confirm('Deseja apagar todas as vendas?')) return;
    sales = [];
    saveSales();
    refreshCash();
    refreshPartners();
  });

  applyFiltersBtn.addEventListener('click', refreshCash);
  if (filterSaleChannelInput) {
    filterSaleChannelInput.addEventListener('change', refreshCash);
  }

  clearFiltersBtn.addEventListener('click', function () {
    filterStartDateInput.value = '';
    filterEndDateInput.value = '';
    if (filterSaleChannelInput) filterSaleChannelInput.value = '';
    syncDashboardFiltersFromCash();
    refreshCash();
  });

  if (dashboardApplyFiltersBtn) {
    dashboardApplyFiltersBtn.addEventListener('click', function () {
      applyDashboardFiltersToCash();
      refreshCash();
    });
  }

  if (dashboardClearFiltersBtn) {
    dashboardClearFiltersBtn.addEventListener('click', function () {
      if (dashboardFilterStartDateInput) dashboardFilterStartDateInput.value = '';
      if (dashboardFilterEndDateInput) dashboardFilterEndDateInput.value = '';
      if (dashboardFilterSaleChannelInput) dashboardFilterSaleChannelInput.value = '';
      applyDashboardFiltersToCash();
      refreshCash();
    });
  }

  exportCsvBtn.addEventListener('click', function () {
    const list = getFilteredSales();
    if (!list.length) {
      alert('Não há vendas para exportar no período selecionado.');
      return;
    }

    const header = ['Data', 'Produto', 'Canal', 'Quantidade', 'Custo Unitario', 'Preco Unitario', 'Receita', 'Despesa', 'Margem %', 'Lucro Liquido'];
    const rows = list.map(function (item) {
      return [
        formatDateTime(item.createdAt),
        item.productName,
        normalizeSaleChannel(item.saleChannel),
        item.quantity,
        item.costPrice.toFixed(2),
        item.salePrice.toFixed(2),
        item.revenue.toFixed(2),
        item.expense.toFixed(2),
        item.margin.toFixed(2),
        item.netProfit.toFixed(2)
      ];
    });

    const csv = [header].concat(rows).map(function (line) {
      return line.map(function (value) {
        const text = String(value).replace(/"/g, '""');
        return '"' + text + '"';
      }).join(';');
    }).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'caixa-zadoni.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  printBtn.addEventListener('click', function () {
    printScreen('cash');
  });

  if (printProductsReportBtn) {
    printProductsReportBtn.addEventListener('click', function () {
      printScreen('products');
    });
  }

  if (printPurchasesReportBtn) {
    printPurchasesReportBtn.addEventListener('click', function () {
      printScreen('purchases');
    });
  }

  if (printPartnersReportBtn) {
    printPartnersReportBtn.addEventListener('click', function () {
      printScreen('partners');
    });
  }

  if (printDashboardReportBtn) {
    printDashboardReportBtn.addEventListener('click', function () {
      printScreen('dashboard');
    });
  }

  purchaseForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const purchaseDate = purchaseDateInput.value;
    const type = purchaseTypeInput.value;
    const item = purchaseItemInput.value.trim();
    const quantity = Number(purchaseQuantityInput.value);
    const total = Number(purchaseTotalInput.value);
    const supplier = purchaseSupplierInput.value.trim();
    const notes = purchaseNotesInput.value.trim();

    if (!purchaseDate || !type || !item || quantity <= 0 || total <= 0) {
      alert('Preencha os dados da compra corretamente.');
      return;
    }

    purchases.unshift({
      id: Date.now().toString(),
      purchaseDate: purchaseDate,
      type: type,
      item: item,
      quantity: quantity,
      total: total,
      supplier: supplier,
      notes: notes,
      createdAt: new Date().toISOString()
    });

    savePurchases();
    renderPurchasesTable();
    refreshCash();
    purchaseForm.reset();
    purchaseQuantityInput.value = '1';
    purchaseDateInput.value = new Date().toISOString().slice(0, 10);
    setActiveTab('cash');
  });

  purchasesTableBody.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-delete-purchase]');
    if (!btn) return;

    const id = btn.getAttribute('data-delete-purchase');
    purchases = purchases.filter(function (item) { return item.id !== id; });
    savePurchases();
    renderPurchasesTable();
    refreshCash();
  });

  clearPurchasesBtn.addEventListener('click', function () {
    if (!confirm('Deseja apagar todas as compras?')) return;
    purchases = [];
    savePurchases();
    renderPurchasesTable();
    refreshCash();
  });

  withdrawalForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const withdrawalDate = withdrawalDateInput.value;
    const type = withdrawalTypeInput.value;
    const amount = Number(withdrawalAmountInput.value);
    const notes = withdrawalNotesInput.value.trim();

    if (!withdrawalDate || !type || amount <= 0) {
      alert('Preencha os dados da saída corretamente.');
      return;
    }

    withdrawals.unshift({
      id: Date.now().toString(),
      withdrawalDate: withdrawalDate,
      type: type,
      amount: amount,
      notes: notes,
      createdAt: new Date().toISOString()
    });

    saveWithdrawals();
    renderWithdrawalsTable();
    refreshCash();
    withdrawalForm.reset();
    withdrawalDateInput.value = new Date().toISOString().slice(0, 10);
  });

  withdrawalsTableBody.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-delete-withdrawal]');
    if (!btn) return;

    const id = btn.getAttribute('data-delete-withdrawal');
    withdrawals = withdrawals.filter(function (item) { return item.id !== id; });
    saveWithdrawals();
    renderWithdrawalsTable();
    refreshCash();
  });

  clearWithdrawalsBtn.addEventListener('click', function () {
    if (!confirm('Deseja apagar todas as saídas?')) return;
    withdrawals = [];
    saveWithdrawals();
    renderWithdrawalsTable();
    refreshCash();
  });

  partnerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const partner = partnerNameInput.value;
    const amount = Number(partnerAmountInput.value);
    const notes = partnerNotesInput.value.trim();

    if (!PARTNERS.includes(partner) || amount <= 0) {
      alert('Selecione um sócio e informe um valor válido.');
      return;
    }

    const currentCycle = getCurrentCycleKey();
    const financials = getCycleFinancials(currentCycle);
    if (financials.balance <= 0) {
      alert('Sem saldo no ciclo atual. Foque em vender ao vivo e digitalmente para gerar ganhos e liberar distribuições.');
      return;
    }
    if (amount > financials.balance) {
      alert('Valor acima do saldo disponível no ciclo atual. Saldo: ' + toMoney(financials.balance));
      return;
    }

    partnerContributions.unshift({
      id: Date.now().toString(),
      partner: partner,
      amount: amount,
      notes: notes,
      createdAt: new Date().toISOString(),
      cycleKey: currentCycle
    });

    savePartnerContributions();
    partnerForm.reset();
    selectedPartnerCycle = getCurrentCycleKey();
    refreshPartners();
    refreshCash();
  });

  partnersTableBody.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-delete-partner-contribution]');
    if (!btn) return;

    const id = btn.getAttribute('data-delete-partner-contribution');
    partnerContributions = partnerContributions.filter(function (item) { return item.id !== id; });
    savePartnerContributions();
    refreshPartners();
    refreshCash();
  });

  clearPartnerContributionsBtn.addEventListener('click', function () {
    if (!confirm('Deseja apagar as contribuições do ciclo selecionado?')) return;
    partnerContributions = partnerContributions.filter(function (item) {
      return item.cycleKey !== selectedPartnerCycle;
    });
    savePartnerContributions();
    refreshPartners();
    refreshCash();
  });

  partnerGoalForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const adonias = Number(goalAdoniasInput.value);
    const zaine = Number(goalZaineInput.value);
    const mayza = Number(goalMayzaInput.value);

    if (adonias < 0 || zaine < 0 || mayza < 0) {
      alert('As metas devem ser maiores ou iguais a zero.');
      return;
    }

    partnerGoals = {
      Adonias: adonias,
      Zaine: zaine,
      Mayza: mayza
    };

    savePartnerGoals();
    refreshPartners();
  });

  partnerCycleSelect.addEventListener('change', function () {
    selectedPartnerCycle = partnerCycleSelect.value;
    refreshPartners();
  });

  loadData();
  bindTabs();
  refreshAll();
})();
