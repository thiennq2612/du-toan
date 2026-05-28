document.addEventListener('DOMContentLoaded', function() {
    // --- 1. STATE & GLOBAL CONFIGURATION ---
    
    // Baseline configuration values (Base State in VND based on Fahasa Excel data)
    let baseState = {
        revenue: 17910737803,       // Doanh thu bán hàng hoá
        cogs: 13265182126,          // Giá vốn hàng bán (74% DT)
        
        // 10 OPEX items
        shippingCost: 578961822,           // 1. Chi phí vận chuyển
        shippingRev: -1038670498,          // 2. DT cước vận chuyển thu lại
        labor: 1698387097,                 // 3. Chi phí nhân công
        advertising: 2890412091,           // 4. Chi phí quảng cáo (hoa hồng)
        packaging: 282193548,              // 5. Chi phí bao bì, đóng gói
        rent: 513696774,                   // 6. Chi phí mặt bằng
        otherOpex: 398903226,              // 7. Chi phí nghiệp vụ khác
        marketingSales: -156653226,        // 8. Bán gói Marketing cho NCC
        shippingDiscount: 0,               // 9. Đối tác vận chuyển chiết khấu
        supplierBonus: -551161290,         // 10. Thưởng Doanh số NCC+CTKM
        
        // Financials/Others
        finIncome: 0,
        finExpense: 0,
        
        taxRate: 0.0                       // Thuế suất 0% cho báo cáo vận hành tháng
    };

    // Simulated scenario modifications in percentage (relative changes)
    let simState = {
        revenuePct: 0,
        cogsPct: 0,
        opexPct: 0,  // Master OPEX slider
        
        // 10 Sub-categories OPEX changes
        shippingCostPct: 0,
        shippingRevPct: 0,
        laborPct: 0,
        advertisingPct: 0,
        packagingPct: 0,
        rentPct: 0,
        otherOpexPct: 0,
        marketingSalesPct: 0,
        shippingDiscountPct: 0,
        supplierBonusPct: 0,
        
        // Financials
        finIncomePct: 0,
        finExpensePct: 0
    };

    // Chart instances
    let profitabilityChart = null;
    let costBepChart = null;

    // --- 2. SELECT DOM ELEMENTS ---
    // Metrics display elements
    const valGrossProfit = document.getElementById('val-gross-profit');
    const badgeGrossProfit = document.getElementById('badge-gross-profit');
    const baseGrossProfitEl = document.getElementById('base-gross-profit');
    
    const valGrossMargin = document.getElementById('val-gross-margin');
    const baseGrossMarginEl = document.getElementById('base-gross-margin');
    
    const valNetProfit = document.getElementById('val-net-profit');
    const badgeNetProfit = document.getElementById('badge-net-profit');
    const baseNetProfitEl = document.getElementById('base-net-profit');
    
    const valNetMargin = document.getElementById('val-net-margin');
    const baseNetMarginEl = document.getElementById('base-net-margin');
    
    const valFixedCosts = document.getElementById('val-fixed-costs');
    const badgeFixedCosts = document.getElementById('badge-fixed-costs');
    const baseFixedCostsEl = document.getElementById('base-fixed-costs');
    
    const valVariableCosts = document.getElementById('val-variable-costs');
    const badgeVariableCosts = document.getElementById('badge-variable-costs');
    const baseVariableCostsEl = document.getElementById('base-variable-costs');
    
    const valBep = document.getElementById('val-bep');
    const badgeBep = document.getElementById('badge-bep');
    const baseBepEl = document.getElementById('base-bep');
    
    const valBepMonth = document.getElementById('val-bep-month');
    const baseBepMonthEl = document.getElementById('base-bep-month');

    // Columns Controls Headers info
    const lblPctRev = document.getElementById('lbl-pct-rev');
    const lblBaseRev = document.getElementById('lbl-base-rev');
    const lblSimRevVal = document.getElementById('lbl-sim-rev-val');
    
    const lblPctCogs = document.getElementById('lbl-pct-cogs');
    const lblBaseCogs = document.getElementById('lbl-base-cogs');
    const lblSimCogsPct = document.getElementById('lbl-sim-cogs-pct');
    
    const lblPctOpex = document.getElementById('lbl-pct-opex');
    const lblBaseOpex = document.getElementById('lbl-base-opex');

    // Interactive Sliders
    const sldRev = document.getElementById('sld-rev');
    const sldCogs = document.getElementById('sld-cogs');
    const sldOpex = document.getElementById('sld-opex');

    // Sub-sliders DOM elements for 10 OPEX items
    const sldShippingCost = document.getElementById('sld-shipping-cost');
    const lblPctShippingCost = document.getElementById('lbl-pct-shipping-cost');
    const lblBaseShippingCost = document.getElementById('lbl-base-shipping-cost');

    const sldShippingRev = document.getElementById('sld-shipping-rev');
    const lblPctShippingRev = document.getElementById('lbl-pct-shipping-rev');
    const lblBaseShippingRev = document.getElementById('lbl-base-shipping-rev');

    const sldLabor = document.getElementById('sld-labor');
    const lblPctLabor = document.getElementById('lbl-pct-labor');
    const lblBaseLabor = document.getElementById('lbl-base-labor');

    const sldAdvertising = document.getElementById('sld-advertising');
    const lblPctAdvertising = document.getElementById('lbl-pct-advertising');
    const lblBaseAdvertising = document.getElementById('lbl-base-advertising');

    const sldPackaging = document.getElementById('sld-packaging');
    const lblPctPackaging = document.getElementById('lbl-pct-packaging');
    const lblBasePackaging = document.getElementById('lbl-base-packaging');

    const sldRent = document.getElementById('sld-rent');
    const lblPctRent = document.getElementById('lbl-pct-rent');
    const lblBaseRent = document.getElementById('lbl-base-rent');

    const sldOtherOpex = document.getElementById('sld-other-opex');
    const lblPctOtherOpex = document.getElementById('lbl-pct-other-opex');
    const lblBaseOtherOpex = document.getElementById('lbl-base-other-opex');

    const sldMarketingSales = document.getElementById('sld-marketing-sales');
    const lblPctMarketingSales = document.getElementById('lbl-pct-marketing-sales');
    const lblBaseMarketingSales = document.getElementById('lbl-base-marketing-sales');

    const sldShippingDiscount = document.getElementById('sld-shipping-discount');
    const lblPctShippingDiscount = document.getElementById('lbl-pct-shipping-discount');
    const lblBaseShippingDiscount = document.getElementById('lbl-base-shipping-discount');

    const sldSupplierBonus = document.getElementById('sld-supplier-bonus');
    const lblPctSupplierBonus = document.getElementById('lbl-pct-supplier-bonus');
    const lblBaseSupplierBonus = document.getElementById('lbl-base-supplier-bonus');

    // Mini Bottom sliders
    const sldFinInc = document.getElementById('sld-fin-inc');
    const lblPctFinInc = document.getElementById('lbl-pct-fin-inc');
    const lblBaseFinInc = document.getElementById('lbl-base-fin-inc');
    
    const sldFinExp = document.getElementById('sld-fin-exp');
    const lblPctFinExp = document.getElementById('lbl-pct-fin-exp');
    const lblBaseFinExp = document.getElementById('lbl-base-fin-exp');

    // Restoration, Config and Base Toggle buttons
    const btnResetAll = document.getElementById('btn-reset-simulator');
    const btnBasePlan = document.getElementById('btn-base-plan');
    const btnBaseActual = document.getElementById('btn-base-actual');
    
    // Modal Config elements
    const btnOpenConfig = document.getElementById('btn-open-config');
    const btnCloseConfig = document.getElementById('btn-close-config');
    const btnCancelConfig = document.getElementById('btn-cancel-config');
    const btnSaveConfig = document.getElementById('btn-save-config');
    const modalConfig = document.getElementById('modal-config');

    // Modal Inputs
    const cfgRevenue = document.getElementById('cfg-revenue');
    const cfgCogs = document.getElementById('cfg-cogs');
    const cfgShippingCost = document.getElementById('cfg-shipping-cost');
    const cfgShippingRev = document.getElementById('cfg-shipping-rev');
    const cfgLabor = document.getElementById('cfg-labor');
    const cfgAdvertising = document.getElementById('cfg-advertising');
    const cfgPackaging = document.getElementById('cfg-packaging');
    const cfgRent = document.getElementById('cfg-rent');
    const cfgOtherOpex = document.getElementById('cfg-other-opex');
    const cfgMarketingSales = document.getElementById('cfg-marketing-sales');
    const cfgShippingDiscount = document.getElementById('cfg-shipping-discount');
    const cfgSupplierBonus = document.getElementById('cfg-supplier-bonus');
    const cfgFinInc = document.getElementById('cfg-fininc');
    const cfgFinEx = document.getElementById('cfg-finex');

    // Insight Assistant DOM elements
    const lblInsightSafetyBadge = document.getElementById('lbl-safety-badge');
    const lblInsightSafetyMargin = document.getElementById('lbl-insight-safety-margin');
    const lblInsightSafetyDesc = document.getElementById('lbl-insight-safety-desc');
    const lblInsightText = document.getElementById('lbl-insight-text');
    const insightPulse = document.getElementById('insight-pulse');


    // --- 3. NUMBER FORMATTING (Billions / Millions in VNĐ) ---
    function formatVND(value) {
        if (value === null || value === undefined || isNaN(value)) {
            return '0đ';
        }
        const absVal = Math.abs(value);
        const sign = value < 0 ? '-' : '';
        if (absVal >= 1000000000) {
            return sign + (absVal / 1000000000).toFixed(1) + 'B';
        } else if (absVal >= 1000000) {
            return sign + (absVal / 1000000).toFixed(1) + 'M';
        } else if (absVal === 0) {
            return '0đ';
        }
        return sign + new Intl.NumberFormat('vi-VN').format(absVal) + 'đ';
    }

    function formatFullVND(value) {
        if (value === null || value === undefined || isNaN(value)) {
            return '0đ';
        }
        const absVal = Math.round(Math.abs(value));
        const sign = value < 0 ? '-' : '';
        return sign + new Intl.NumberFormat('vi-VN').format(absVal) + 'đ';
    }

    function formatNumberInput(value) {
        if (value === null || value === undefined) {
            return '';
        }
        let str = value.toString();
        let isNeg = str.startsWith('-');
        let clean = str.replace(/[^0-9]/g, '');
        if (!clean) return isNeg ? '-' : '';
        let parsed = parseFloat(clean);
        if (isNaN(parsed)) return isNeg ? '-' : '';
        let formatted = new Intl.NumberFormat('en-US').format(parsed);
        return (isNeg ? '-' : '') + formatted;
    }

    function parseNumberInput(str) {
        if (!str) return 0;
        let isNeg = str.toString().startsWith('-');
        let clean = str.toString().replace(/[^0-9]/g, '');
        let val = parseFloat(clean) || 0;
        return isNeg ? -val : val;
    }


    // --- 4. CORE CVP FINANCIAL CALCULATIONS ---
    function calculateFinancials() {
        // --- BASE CASE CALCULATIONS ---
        const baseRev = baseState.revenue;
        const baseCOGS = baseState.cogs;
        const baseGP = baseRev - baseCOGS;
        const baseGPM = baseRev > 0 ? (baseGP / baseRev) * 100 : 0;
        
        // Variable: shippingCost + shippingRev + advertising + marketingSales + shippingDiscount
        const baseVariableOPEX = baseState.shippingCost + baseState.shippingRev + baseState.advertising + baseState.marketingSales + baseState.shippingDiscount;
        const baseVC = baseCOGS + baseVariableOPEX;
        
        // Fixed: labor + packaging + rent + otherOpex + supplierBonus
        const baseFixedOPEX = baseState.labor + baseState.packaging + baseState.rent + baseState.otherOpex + baseState.supplierBonus;
        const baseFC = baseFixedOPEX + baseState.finExpense;

        // Contribution Margin Ratio (CVP)
        const baseCMR = baseRev > 0 ? (baseRev - baseVC) / baseRev : 0;
        const baseBEP = baseCMR > 0 ? baseFC / baseCMR : 0;
        const baseBEPMonth = baseRev > 0 ? (baseBEP / baseRev) * 12 : 0;

        // EBT and Net Profit
        const baseTotalOPEX = baseVariableOPEX + baseFixedOPEX;
        const baseEBT = baseGP + baseState.finIncome - baseTotalOPEX - baseState.finExpense;
        const baseNP = baseEBT * (1 - baseState.taxRate);
        const baseNPM = baseRev > 0 ? (baseNP / baseRev) * 100 : 0;

        // --- SIMULATED CASE CALCULATIONS ---
        const simRev = baseState.revenue * (1 + simState.revenuePct / 100);
        const simCOGS = baseState.cogs * (1 + simState.cogsPct / 100);
        const simGP = simRev - simCOGS;
        const simGPM = simRev > 0 ? (simGP / simRev) * 100 : 0;

        // 10 Sub-categories OPEX simulated
        const simShippingCost = baseState.shippingCost * (1 + simState.shippingCostPct / 100);
        const simShippingRev = baseState.shippingRev * (1 + simState.shippingRevPct / 100);
        const simLabor = baseState.labor * (1 + simState.laborPct / 100);
        const simAdvertising = baseState.advertising * (1 + simState.advertisingPct / 100);
        const simPackaging = baseState.packaging * (1 + simState.packagingPct / 100);
        const simRent = baseState.rent * (1 + simState.rentPct / 100);
        const simOtherOpex = baseState.otherOpex * (1 + simState.otherOpexPct / 100);
        const simMarketingSales = baseState.marketingSales * (1 + simState.marketingSalesPct / 100);
        const simShippingDiscount = baseState.shippingDiscount * (1 + simState.shippingDiscountPct / 100);
        const simSupplierBonus = baseState.supplierBonus * (1 + simState.supplierBonusPct / 100);

        // Sum Variable vs Fixed
        const simVariableOPEX = simShippingCost + simShippingRev + simAdvertising + simMarketingSales + simShippingDiscount;
        const simVC = simCOGS + simVariableOPEX;

        const simFixedOPEX = simLabor + simPackaging + simRent + simOtherOpex + simSupplierBonus;
        const simFinExp = baseState.finExpense * (1 + simState.finExpensePct / 100);
        const simFC = simFixedOPEX + simFinExp;

        // Total OPEX
        const simTotalOPEX = simVariableOPEX + simFixedOPEX;

        // Contribution Margin Ratio
        const simCMR = simRev > 0 ? (simRev - simVC) / simRev : 0;
        const simBEP = simCMR > 0 ? simFC / simCMR : 0;
        const simBEPMonth = simRev > 0 ? (simBEP / simRev) * 12 : 0;

        // Financial Income
        const simFinInc = baseState.finIncome * (1 + simState.finIncomePct / 100);

        // EBT and Net Profit
        const simEBT = simGP + simFinInc - simTotalOPEX - simFinExp;
        const simNP = simEBT * (1 - baseState.taxRate);
        const simNPM = simRev > 0 ? (simNP / simRev) * 100 : 0;

        // Safety Margin
        const safetyMarginVal = simRev - simBEP;
        const safetyMarginPct = simRev > 0 ? (safetyMarginVal / simRev) * 100 : 0;

        return {
            base: {
                revenue: baseRev,
                cogs: baseCOGS,
                gp: baseGP,
                gpm: baseGPM,
                vc: baseVC,
                fc: baseFC,
                bep: baseBEP,
                bepMonth: baseBEPMonth,
                np: baseNP,
                npm: baseNPM,
                opex: baseTotalOPEX
            },
            sim: {
                revenue: simRev,
                cogs: simCOGS,
                cogsPctOfRev: simRev > 0 ? (simCOGS / simRev) * 100 : 0,
                gp: simGP,
                gpm: simGPM,
                vc: simVC,
                fc: simFC,
                bep: simBEP,
                bepMonth: simBEPMonth,
                np: simNP,
                npm: simNPM,
                opex: simTotalOPEX,
                safetyMarginVal: safetyMarginVal,
                safetyMarginPct: safetyMarginPct
            }
        };
    }


    // --- 5. RENDER USER INTERFACE ---
    function updateUI() {
        const results = calculateFinancials();
        const base = results.base;
        const sim = results.sim;

        // A. Render 8 KPI Card Values
        // Lợi nhuận gộp
        valGrossProfit.textContent = formatVND(sim.gp);
        baseGrossProfitEl.textContent = formatVND(base.gp);
        const diffGP = base.gp > 0 ? ((sim.gp - base.gp) / base.gp) * 100 : 0;
        badgeGrossProfit.textContent = (diffGP >= 0 ? '+' : '') + diffGP.toFixed(1) + '%';
        badgeGrossProfit.className = 'val-badge ' + (diffGP > 0 ? 'text-green' : (diffGP < 0 ? 'text-red' : ''));

        // Biên lợi nhuận gộp
        valGrossMargin.textContent = sim.gpm.toFixed(1) + '%';
        baseGrossMarginEl.textContent = base.gpm.toFixed(1) + '%';

        // Lợi nhuận ròng
        valNetProfit.textContent = formatVND(sim.np);
        baseNetProfitEl.textContent = formatVND(base.np);
        const diffNP = base.np > 0 ? ((sim.np - base.np) / base.np) * 100 : 0;
        badgeNetProfit.textContent = (diffNP >= 0 ? '+' : '') + diffNP.toFixed(1) + '%';
        badgeNetProfit.className = 'val-badge ' + (sim.np >= 0 ? 'text-purple' : 'text-red');

        // Biên lợi nhuận ròng
        valNetMargin.textContent = sim.npm.toFixed(1) + '%';
        baseNetMarginEl.textContent = base.npm.toFixed(1) + '%';

        // Tổng định phí (FC)
        valFixedCosts.textContent = formatVND(sim.fc);
        baseFixedCostsEl.textContent = formatVND(base.fc);
        const diffFC = base.fc > 0 ? ((sim.fc - base.fc) / base.fc) * 100 : 0;
        badgeFixedCosts.textContent = (diffFC >= 0 ? '+' : '') + diffFC.toFixed(1) + '%';
        badgeFixedCosts.className = 'val-badge ' + (diffFC > 0 ? 'text-red' : (diffFC < 0 ? 'text-green' : ''));

        // Tổng biến phí (VC)
        valVariableCosts.textContent = formatVND(sim.vc);
        baseVariableCostsEl.textContent = formatVND(base.vc);
        const diffVC = base.vc > 0 ? ((sim.vc - base.vc) / base.vc) * 100 : 0;
        badgeVariableCosts.textContent = (diffVC >= 0 ? '+' : '') + diffVC.toFixed(1) + '%';
        badgeVariableCosts.className = 'val-badge ' + (diffVC > 0 ? 'text-red' : (diffVC < 0 ? 'text-green' : ''));

        // Điểm hòa vốn (BEP)
        valBep.textContent = formatVND(sim.bep);
        baseBepEl.textContent = formatVND(base.bep);
        const diffBepVal = base.bep > 0 ? ((sim.bep - base.bep) / base.bep) * 100 : 0;
        badgeBep.textContent = (diffBepVal >= 0 ? '+' : '') + diffBepVal.toFixed(1) + '%';
        badgeBep.className = 'val-badge ' + (diffBepVal > 0 ? 'text-red' : (diffBepVal < 0 ? 'text-green' : 'text-purple'));

        // Tháng hòa vốn
        valBepMonth.textContent = sim.bepMonth.toFixed(1);
        baseBepMonthEl.textContent = base.bepMonth.toFixed(1);

        // B. Update Sliders Header Information
        // Column 1: Revenue
        lblPctRev.innerHTML = `${simState.revenuePct >= 0 ? '+' : ''}${simState.revenuePct}% <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`;
        lblPctRev.className = `pct-dropdown ${simState.revenuePct > 0 ? 'text-green' : (simState.revenuePct < 0 ? 'text-red' : '')}`;
        lblBaseRev.textContent = `→ ${formatVND(base.revenue)}`;
        lblSimRevVal.textContent = formatVND(sim.revenue);

        // Column 2: COGS
        lblPctCogs.innerHTML = `${simState.cogsPct >= 0 ? '+' : ''}${simState.cogsPct}% <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`;
        lblPctCogs.className = `pct-dropdown ${simState.cogsPct > 0 ? 'text-red' : (simState.cogsPct < 0 ? 'text-green' : '')}`;
        lblBaseCogs.textContent = `→ ${formatVND(base.cogs)}`;
        lblSimCogsPct.textContent = sim.cogsPctOfRev.toFixed(1) + '%';

        // Column 3: OPEX
        const totalOpexDiffPct = base.opex > 0 ? ((sim.opex - base.opex) / base.opex) * 100 : 0;
        lblPctOpex.innerHTML = `${totalOpexDiffPct >= 0 ? '+' : ''}${totalOpexDiffPct.toFixed(0)}% <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`;
        lblPctOpex.className = `pct-dropdown active ${totalOpexDiffPct > 0 ? 'text-red' : (totalOpexDiffPct < 0 ? 'text-green' : 'text-purple')}`;
        lblBaseOpex.textContent = `→ ${formatVND(base.opex)}`;

        // Sub-sliders labels (NO TRUNCATION IN TEXT CONTENT)
        // 1. Shipping Cost
        lblPctShippingCost.textContent = (simState.shippingCostPct >= 0 ? '+' : '') + simState.shippingCostPct + '%';
        lblPctShippingCost.className = 'sub-pct ' + (simState.shippingCostPct > 0 ? 'text-red' : (simState.shippingCostPct < 0 ? 'text-green' : ''));
        lblBaseShippingCost.textContent = `→ ${formatVND(baseState.shippingCost * (1 + simState.shippingCostPct/100))}`;

        // 2. Shipping Revenue Collected
        lblPctShippingRev.textContent = (simState.shippingRevPct >= 0 ? '+' : '') + simState.shippingRevPct + '%';
        lblPctShippingRev.className = 'sub-pct ' + (simState.shippingRevPct > 0 ? 'text-green' : (simState.shippingRevPct < 0 ? 'text-red' : ''));
        lblBaseShippingRev.textContent = `→ ${formatVND(baseState.shippingRev * (1 + simState.shippingRevPct/100))}`;

        // 3. Labor
        lblPctLabor.textContent = (simState.laborPct >= 0 ? '+' : '') + simState.laborPct + '%';
        lblPctLabor.className = 'sub-pct ' + (simState.laborPct > 0 ? 'text-red' : (simState.laborPct < 0 ? 'text-green' : ''));
        lblBaseLabor.textContent = `→ ${formatVND(baseState.labor * (1 + simState.laborPct/100))}`;

        // 4. Advertising / Commission
        lblPctAdvertising.textContent = (simState.advertisingPct >= 0 ? '+' : '') + simState.advertisingPct + '%';
        lblPctAdvertising.className = 'sub-pct ' + (simState.advertisingPct > 0 ? 'text-red' : (simState.advertisingPct < 0 ? 'text-green' : ''));
        lblBaseAdvertising.textContent = `→ ${formatVND(baseState.advertising * (1 + simState.advertisingPct/100))}`;

        // 5. Packaging
        lblPctPackaging.textContent = (simState.packagingPct >= 0 ? '+' : '') + simState.packagingPct + '%';
        lblPctPackaging.className = 'sub-pct ' + (simState.packagingPct > 0 ? 'text-red' : (simState.packagingPct < 0 ? 'text-green' : ''));
        lblBasePackaging.textContent = `→ ${formatVND(baseState.packaging * (1 + simState.packagingPct/100))}`;

        // 6. Rent
        lblPctRent.textContent = (simState.rentPct >= 0 ? '+' : '') + simState.rentPct + '%';
        lblPctRent.className = 'sub-pct ' + (simState.rentPct > 0 ? 'text-red' : (simState.rentPct < 0 ? 'text-green' : ''));
        lblBaseRent.textContent = `→ ${formatVND(baseState.rent * (1 + simState.rentPct/100))}`;

        // 7. Other Operations
        lblPctOtherOpex.textContent = (simState.otherOpexPct >= 0 ? '+' : '') + simState.otherOpexPct + '%';
        lblPctOtherOpex.className = 'sub-pct ' + (simState.otherOpexPct > 0 ? 'text-red' : (simState.otherOpexPct < 0 ? 'text-green' : ''));
        lblBaseOtherOpex.textContent = `→ ${formatVND(baseState.otherOpex * (1 + simState.otherOpexPct/100))}`;

        // 8. Supplier Marketing Sales
        lblPctMarketingSales.textContent = (simState.marketingSalesPct >= 0 ? '+' : '') + simState.marketingSalesPct + '%';
        lblPctMarketingSales.className = 'sub-pct ' + (simState.marketingSalesPct > 0 ? 'text-green' : (simState.marketingSalesPct < 0 ? 'text-red' : ''));
        lblBaseMarketingSales.textContent = `→ ${formatVND(baseState.marketingSales * (1 + simState.marketingSalesPct/100))}`;

        // 9. Shipping Discount
        lblPctShippingDiscount.textContent = (simState.shippingDiscountPct >= 0 ? '+' : '') + simState.shippingDiscountPct + '%';
        lblPctShippingDiscount.className = 'sub-pct ' + (simState.shippingDiscountPct > 0 ? 'text-green' : (simState.shippingDiscountPct < 0 ? 'text-red' : ''));
        lblBaseShippingDiscount.textContent = `→ ${formatVND(baseState.shippingDiscount * (1 + simState.shippingDiscountPct/100))}`;

        // 10. Supplier Sales Bonus
        lblPctSupplierBonus.textContent = (simState.supplierBonusPct >= 0 ? '+' : '') + simState.supplierBonusPct + '%';
        lblPctSupplierBonus.className = 'sub-pct ' + (simState.supplierBonusPct > 0 ? 'text-green' : (simState.supplierBonusPct < 0 ? 'text-red' : ''));
        lblBaseSupplierBonus.textContent = `→ ${formatVND(baseState.supplierBonus * (1 + simState.supplierBonusPct/100))}`;

        // Mini bottom widgets labels
        // Financial Income
        lblPctFinInc.textContent = (simState.finIncomePct >= 0 ? '+' : '') + simState.finIncomePct + '%';
        lblPctFinInc.className = 'pct-badge ' + (simState.finIncomePct > 0 ? '' : 'text-muted');
        lblBaseFinInc.textContent = `→ ${formatVND(baseState.finIncome * (1 + simState.finIncomePct/100))}`;

        // Financial Expense
        lblPctFinExp.textContent = (simState.finExpensePct >= 0 ? '+' : '') + simState.finExpensePct + '%';
        lblPctFinExp.className = 'pct-badge text-red ' + (simState.finExpensePct > 0 ? '' : 'text-muted');
        lblBaseFinExp.textContent = `→ ${formatVND(baseState.finExpense * (1 + simState.finExpensePct/100))}`;

        // C. Update Insight Assistant
        let safetyTextBadge = "AN TOÀN";
        let safetyBadgeClass = "safety-status-badge safe";
        let safetyDescText = "Doanh thu giả lập của bạn hiện đang lớn hơn điểm hòa vốn.";
        let heartbeatColor = "#10b981"; // green

        if (sim.safetyMarginVal < 0) {
            safetyTextBadge = "RỦI RO CAO";
            safetyBadgeClass = "safety-status-badge risk";
            safetyDescText = "Doanh thu không đủ bù đắp chi phí cố định & biến phí.";
            heartbeatColor = "#ef4444"; // red
        } else if (sim.safetyMarginPct < 10) {
            safetyTextBadge = "CẢNH BÁO / BIÊN MỎNG";
            safetyBadgeClass = "safety-status-badge warning";
            safetyDescText = "Doanh thu sát nút điểm hòa vốn. Rủi ro lỗ cao.";
            heartbeatColor = "#f59e0b"; // yellow
        }

        if (lblInsightSafetyBadge) {
            lblInsightSafetyBadge.textContent = safetyTextBadge;
            lblInsightSafetyBadge.className = safetyBadgeClass;
        }
        
        lblInsightSafetyMargin.textContent = `${sim.safetyMarginVal >= 0 ? '+' : ''}${sim.safetyMarginPct.toFixed(1)}% (${formatVND(sim.safetyMarginVal)})`;
        lblInsightSafetyMargin.className = sim.safetyMarginVal >= 0 ? "text-green" : "text-red";
        lblInsightSafetyDesc.textContent = safetyDescText;
        insightPulse.style.background = heartbeatColor;
        insightPulse.style.boxShadow = `0 0 10px ${heartbeatColor}`;

        // Construct Vietnamese Insight Analysis
        let insightHTML = "";
        const simAd = baseState.advertising * (1 + simState.advertisingPct / 100);
        const adDiffValue = Math.abs(simAd - baseState.advertising);
        const adChangeText = simState.advertisingPct > 0
            ? `tăng ngân sách Quảng cáo (hoa hồng) thêm <strong class="text-red font-semibold">+${simState.advertisingPct}%</strong> (tương đương <strong>+${formatVND(adDiffValue)}</strong>)`
            : (simState.advertisingPct < 0 
                ? `cắt giảm Quảng cáo (hoa hồng) xuống <strong class="text-green font-semibold">${simState.advertisingPct}%</strong> (tương đương <strong>-${formatVND(adDiffValue)}</strong>)`
                : `giữ nguyên ngân sách Quảng cáo (hoa hồng) (<strong>${formatVND(baseState.advertising)}</strong>)`);

        insightHTML += `Bạn đang giả lập ${adChangeText}. `;

        if (sim.fc !== base.fc) {
            const diffFcVal = sim.fc - base.fc;
            insightHTML += `Các điều chỉnh khác kéo theo tổng chi phí cố định (FC) thay đổi thành <strong>${formatVND(sim.fc)}</strong> (${(diffFcVal >= 0 ? '+' : '')}${((diffFcVal/base.fc)*100).toFixed(1)}%). `;
        }

        // Calculate Revenue required to reach break-even point
        insightHTML += `<br><br>🎯 <strong>Ngưỡng hòa vốn kịch bản mới:</strong> `;
        insightHTML += `Để hòa vốn kịch bản này, doanh nghiệp của bạn bắt buộc phải đạt doanh thu thuần tối thiểu là `;
        insightHTML += `<strong class="text-purple font-bold">${formatVND(sim.bep)}</strong> (chạm điểm hòa vốn vào tháng thứ <strong>${sim.bepMonth.toFixed(1)}</strong>). `;

        if (sim.bep > base.revenue) {
            const revGrowthNeededVal = ((sim.bep - base.revenue) / base.revenue) * 100;
            insightHTML += `Do đó, bạn phải tạo ra thêm ít nhất <strong class="text-blue font-semibold">+${formatVND(sim.bep - base.revenue)}</strong> doanh thu `;
            insightHTML += `(tương đương tăng trưởng doanh thu <strong>+${revGrowthNeededVal.toFixed(1)}%</strong>) chỉ để bảo vệ điểm hòa vốn. `;
        } else {
            insightHTML += `Doanh thu thực tế cũ của bạn vẫn cao hơn điểm hòa vốn mới này, giúp biên an toàn vẫn giữ được ở mức tích cực. `;
        }

        // Profitability assessment
        insightHTML += `<br><br>💡 <strong>Đánh giá khả năng sinh lời:</strong> `;
        if (sim.np > base.np) {
            const profitDiffVal = sim.np - base.np;
            insightHTML += `Kịch bản <strong class="text-green">CỰC KỲ HIỆU QUẢ</strong>. Lợi nhuận ròng tăng thêm `;
            insightHTML += `<strong class="text-green font-bold">+${formatVND(profitDiffVal)}</strong> (+${(((sim.np - base.np)/base.np)*100).toFixed(1)}%) so với kế hoạch ban đầu. `;
            
            if (adDiffValue > 0 && simState.advertisingPct > 0) {
                const incrementalROI = ((sim.revenue - base.revenue) / adDiffValue) * 100;
                insightHTML += `Hiệu quả quảng cáo gia tăng (Incremental Marketing ROI) đạt <strong class="text-blue font-semibold">${incrementalROI.toFixed(0)}%</strong> (chi thêm 1đ quảng cáo thu lại ${((sim.revenue - base.revenue)/adDiffValue).toFixed(1)}đ doanh thu).`;
            }
        } else if (sim.np >= 0) {
            insightHTML += `Doanh nghiệp vẫn <strong class="text-green">ĐANG CÓ LÃI</strong> ở mức <strong>${formatVND(sim.np)}</strong> nhưng lợi nhuận ròng bị sụt giảm `;
            insightHTML += `<strong class="text-red font-semibold">-${formatVND(Math.abs(sim.np - base.np))}</strong> so với kịch bản gốc. Bạn hãy thử kéo tăng thanh trượt Doanh thu ở Cột 1 để xem cần tăng trưởng bao nhiêu phần trăm doanh thu mới bù đắp được chi phí tăng thêm!`;
        } else {
            insightHTML += `Kịch bản này <strong class="text-red font-bold">LỖ NẶNG / BỊ THÂM HỤT DÒNG TIỀN</strong>. Doanh nghiệp của bạn sẽ chịu lỗ ròng `;
            insightHTML += `<strong class="text-red font-bold">${formatVND(sim.np)}</strong>. Cần điều chỉnh kéo tăng Doanh thu ngay lập tức hoặc cắt giảm chi phí OPEX/COGS trước khi đưa vào thực thi chiến dịch này!`;
        }

        lblInsightText.innerHTML = insightHTML;

        // D. Redraw charts with new values
        updateChartsData(base, sim);
    }


    // --- 6. CHART.JS DATA SYNCHRONIZATION ---
    function initCharts() {
        // A. Profitability Chart
        const ctxProfit = document.getElementById('chart-profitability').getContext('2d');
        profitabilityChart = new Chart(ctxProfit, {
            type: 'bar',
            data: {
                labels: ['Doanh Thu', 'Lợi Nhuận Gộp', 'Lợi Nhuận Ròng'],
                datasets: [
                    {
                        label: 'Base',
                        data: [0, 0, 0],
                        backgroundColor: '#B0B5C9',
                        borderColor: '#94a3b8',
                        borderWidth: 0,
                        borderRadius: 4,
                        maxBarThickness: 32
                    },
                    {
                        label: 'Scenario',
                        data: [0, 0, 0],
                        backgroundColor: '#5A45D8',
                        borderColor: '#4e3bc9',
                        borderWidth: 0,
                        borderRadius: 4,
                        maxBarThickness: 32
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#64748b', font: { family: 'Inter', size: 11, weight: '500' } }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + formatFullVND(context.raw);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
                        categoryPercentage: 0.6,
                        barPercentage: 0.95
                    },
                    y: {
                        grid: { color: '#f1f5f9' },
                        ticks: {
                            color: '#64748b',
                            font: { family: 'Inter', size: 10 },
                            callback: function(value) { return formatVND(value); }
                        }
                    }
                }
            }
        });

        // B. Cost & BEP Dual-Y Axis Chart
        const ctxCostBep = document.getElementById('chart-cost-bep').getContext('2d');
        costBepChart = new Chart(ctxCostBep, {
            type: 'bar',
            data: {
                labels: ['Định Phí (FC)', 'Hòa Vốn (BEP)', 'Thời Điểm (Tháng)'],
                datasets: [
                    {
                        label: 'Scenario (VNĐ)',
                        data: [0, 0, null],
                        backgroundColor: '#3B82F6',
                        yAxisID: 'y',
                        borderRadius: 4,
                        maxBarThickness: 32,
                        grouped: false
                    },
                    {
                        label: 'Base (VNĐ)',
                        data: [0, 0, null],
                        backgroundColor: '#94A3B8',
                        yAxisID: 'y',
                        borderRadius: 4,
                        maxBarThickness: 32,
                        grouped: false
                    },
                    {
                        label: 'Scenario (Tháng)',
                        data: [null, null, 0],
                        backgroundColor: '#3B82F6',
                        yAxisID: 'y1',
                        borderRadius: 4,
                        maxBarThickness: 32,
                        grouped: false
                    },
                    {
                        label: 'Base (Tháng)',
                        data: [null, null, 0],
                        backgroundColor: '#334155',
                        yAxisID: 'y1',
                        borderRadius: 4,
                        maxBarThickness: 32,
                        grouped: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#64748b',
                            font: { family: 'Inter', size: 10, weight: '500' }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                if (context.datasetIndex >= 2) {
                                    return context.dataset.label + ': ' + context.raw.toFixed(1) + ' tháng';
                                }
                                return context.dataset.label + ': ' + formatFullVND(context.raw);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
                        categoryPercentage: 0.4,
                        barPercentage: 0.95
                    },
                    y: {
                        type: 'linear',
                        position: 'left',
                        grid: { color: '#f1f5f9' },
                        ticks: {
                            color: '#64748b',
                            font: { family: 'Inter', size: 10 },
                            callback: function(value) { return formatVND(value); }
                        }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        min: 0,
                        max: 12,
                        grid: { display: false },
                        ticks: {
                            color: '#64748b',
                            font: { family: 'Inter', size: 10 },
                            callback: function(value) { return value + ' th'; }
                        }
                    }
                }
            }
        });
    }

    function updateChartsData(base, sim) {
        if (!profitabilityChart || !costBepChart) return;

        // 1. Update Profitability
        profitabilityChart.data.datasets[0].data = [base.revenue, base.gp, base.np];
        profitabilityChart.data.datasets[1].data = [sim.revenue, sim.gp, sim.np];
        
        // Highlight scenario net profit bar in red if losing
        profitabilityChart.data.datasets[1].backgroundColor = [
            '#5A45D8',
            '#5A45D8',
            sim.np >= 0 ? '#5A45D8' : '#ef4444'
        ];
        profitabilityChart.update();

        // 2. Update Cost & BEP
        // VNĐ values
        costBepChart.data.datasets[0].data = [sim.fc, sim.bep, null]; // Scenario
        costBepChart.data.datasets[1].data = [base.fc, base.bep, null]; // Base
        
        // Month values
        costBepChart.data.datasets[2].data = [null, null, sim.bepMonth]; // Scenario
        costBepChart.data.datasets[3].data = [null, null, base.bepMonth]; // Base
        
        costBepChart.update();
    }


    // --- 7. BIND INTERACTIVE SLIDER EVENT LISTENERS ---
    
    // A. Column 1: Revenue
    sldRev.addEventListener('input', function() {
        simState.revenuePct = parseInt(this.value) || 0;
        updateUI();
    });

    // B. Column 2: COGS
    sldCogs.addEventListener('input', function() {
        simState.cogsPct = parseInt(this.value) || 0;
        updateUI();
    });

    // C. Column 3: OPEX Master Slider
    sldOpex.addEventListener('input', function() {
        const opexScale = parseInt(this.value) || 0;
        simState.opexPct = opexScale;

        // Update all sub-OPEX category percentages proportionally!
        simState.shippingCostPct = opexScale;
        simState.shippingRevPct = opexScale;
        simState.laborPct = opexScale;
        simState.advertisingPct = opexScale;
        simState.packagingPct = opexScale;
        simState.rentPct = opexScale;
        simState.otherOpexPct = opexScale;
        simState.marketingSalesPct = opexScale;
        simState.shippingDiscountPct = opexScale;
        simState.supplierBonusPct = opexScale;

        // Synchronize DOM sub-sliders handles
        sldShippingCost.value = opexScale;
        sldShippingRev.value = opexScale;
        sldLabor.value = opexScale;
        sldAdvertising.value = opexScale;
        sldPackaging.value = opexScale;
        sldRent.value = opexScale;
        sldOtherOpex.value = opexScale;
        sldMarketingSales.value = opexScale;
        sldShippingDiscount.value = opexScale;
        sldSupplierBonus.value = opexScale;

        updateUI();
    });

    // D. Fine-tuning sub-category sliders inside OPEX
    sldShippingCost.addEventListener('input', function() {
        simState.shippingCostPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldShippingRev.addEventListener('input', function() {
        simState.shippingRevPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldLabor.addEventListener('input', function() {
        simState.laborPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldAdvertising.addEventListener('input', function() {
        simState.advertisingPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldPackaging.addEventListener('input', function() {
        simState.packagingPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldRent.addEventListener('input', function() {
        simState.rentPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldOtherOpex.addEventListener('input', function() {
        simState.otherOpexPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldMarketingSales.addEventListener('input', function() {
        simState.marketingSalesPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldShippingDiscount.addEventListener('input', function() {
        simState.shippingDiscountPct = parseInt(this.value) || 0;
        updateUI();
    });

    sldSupplierBonus.addEventListener('input', function() {
        simState.supplierBonusPct = parseInt(this.value) || 0;
        updateUI();
    });

    // E. Mini bottom widgets sliders
    sldFinInc.addEventListener('input', function() {
        simState.finIncomePct = parseInt(this.value) || 0;
        updateUI();
    });

    sldFinExp.addEventListener('input', function() {
        simState.finExpensePct = parseInt(this.value) || 0;
        updateUI();
    });


    // --- 8. BASELINE CONFIG MODAL DIALOG CONTROLS ---

    // Open Modal Configuration
    function openConfigModal() {
        // Load current state into inputs formatted with commas
        cfgRevenue.value = formatNumberInput(baseState.revenue);
        cfgCogs.value = formatNumberInput(baseState.cogs);
        cfgShippingCost.value = formatNumberInput(baseState.shippingCost);
        cfgShippingRev.value = formatNumberInput(baseState.shippingRev);
        cfgLabor.value = formatNumberInput(baseState.labor);
        cfgAdvertising.value = formatNumberInput(baseState.advertising);
        cfgPackaging.value = formatNumberInput(baseState.packaging);
        cfgRent.value = formatNumberInput(baseState.rent);
        cfgOtherOpex.value = formatNumberInput(baseState.otherOpex);
        cfgMarketingSales.value = formatNumberInput(baseState.marketingSales);
        cfgShippingDiscount.value = formatNumberInput(baseState.shippingDiscount);
        cfgSupplierBonus.value = formatNumberInput(baseState.supplierBonus);
        cfgFinInc.value = formatNumberInput(baseState.finIncome);
        cfgFinEx.value = formatNumberInput(baseState.finExpense);

        modalConfig.classList.add('active');
    }

    function closeConfigModal() {
        modalConfig.classList.remove('active');
    }

    function saveConfigModal() {
        // Read form values and save to baseState (parse commas first)
        baseState.revenue = parseNumberInput(cfgRevenue.value);
        baseState.cogs = parseNumberInput(cfgCogs.value);
        baseState.shippingCost = parseNumberInput(cfgShippingCost.value);
        baseState.shippingRev = parseNumberInput(cfgShippingRev.value);
        baseState.labor = parseNumberInput(cfgLabor.value);
        baseState.advertising = parseNumberInput(cfgAdvertising.value);
        baseState.packaging = parseNumberInput(cfgPackaging.value);
        baseState.rent = parseNumberInput(cfgRent.value);
        baseState.otherOpex = parseNumberInput(cfgOtherOpex.value);
        baseState.marketingSales = parseNumberInput(cfgMarketingSales.value);
        baseState.shippingDiscount = parseNumberInput(cfgShippingDiscount.value);
        baseState.supplierBonus = parseNumberInput(cfgSupplierBonus.value);
        baseState.finIncome = parseNumberInput(cfgFinInc.value);
        baseState.finExpense = parseNumberInput(cfgFinEx.value);

        closeConfigModal();
        updateUI();
    }

    // Attach dynamic real-time comma formatting event listeners to config input fields
    const configInputs = [
        cfgRevenue, cfgCogs, cfgShippingCost, cfgShippingRev, cfgLabor,
        cfgAdvertising, cfgPackaging, cfgRent, cfgOtherOpex, cfgMarketingSales,
        cfgShippingDiscount, cfgSupplierBonus, cfgFinInc, cfgFinEx
    ];

    configInputs.forEach(input => {
        if (input) {
            // Force type to text so we can display commas
            input.type = 'text';
            
            // Listen to input and format while typing cleanly without cursor jumping
            input.addEventListener('input', function() {
                let cursorPosition = this.selectionStart;
                let originalLength = this.value.length;
                
                // Format input content natively preserving negative signs
                let formatted = formatNumberInput(this.value);
                this.value = formatted;
                
                // Adjust cursor position to handle comma addition/removal
                let newLength = this.value.length;
                cursorPosition = cursorPosition + (newLength - originalLength);
                this.setSelectionRange(cursorPosition, cursorPosition);
            });
        }
    });

    btnOpenConfig.addEventListener('click', openConfigModal);
    btnCloseConfig.addEventListener('click', closeConfigModal);
    btnCancelConfig.addEventListener('click', closeConfigModal);
    btnSaveConfig.addEventListener('click', saveConfigModal);

    // Click on baseline values elements triggers modal configurator!
    document.querySelectorAll('.click-to-edit').forEach(el => {
        el.addEventListener('click', openConfigModal);
    });

    // Close modal on overlay click
    modalConfig.addEventListener('click', function(e) {
        if (e.target === modalConfig) {
            closeConfigModal();
        }
    });


    // --- 9. INTERACTIVE DROPDOWN PERCENTAGE Presets ---
    
    // Toggle dropdown boxes when clicking triggers
    document.querySelectorAll('[data-dropdown]').forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdownId = this.getAttribute('data-dropdown');
            const dropdownBox = document.getElementById(dropdownId);
            const parent = this.parentElement;

            // Close all other dropdowns
            document.querySelectorAll('.dropdown-trigger-container').forEach(container => {
                if (container !== parent) {
                    container.classList.remove('active');
                }
            });

            // Toggle current dropdown
            parent.classList.toggle('active');
        });
    });

    // Handle selecting values in dropdown options
    document.querySelectorAll('.dropdown-option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            const val = parseInt(this.getAttribute('data-value')) || 0;
            const container = this.closest('.dropdown-trigger-container');
            const trigger = container.querySelector('[data-dropdown]');
            const dropdownId = trigger.getAttribute('data-dropdown');

            container.classList.remove('active'); // Close menu

            // Apply value to the respective slider
            if (dropdownId === 'dropdown-rev') {
                sldRev.value = val;
                simState.revenuePct = val;
            } else if (dropdownId === 'dropdown-cogs') {
                sldCogs.value = val;
                simState.cogsPct = val;
            } else if (dropdownId === 'dropdown-opex') {
                // Apply to master slider and sub sliders
                sldOpex.value = val;
                simState.opexPct = val;
                simState.shippingCostPct = val;
                simState.shippingRevPct = val;
                simState.laborPct = val;
                simState.advertisingPct = val;
                simState.packagingPct = val;
                simState.rentPct = val;
                simState.otherOpexPct = val;
                simState.marketingSalesPct = val;
                simState.shippingDiscountPct = val;
                simState.supplierBonusPct = val;

                sldShippingCost.value = val;
                sldShippingRev.value = val;
                sldLabor.value = val;
                sldAdvertising.value = val;
                sldPackaging.value = val;
                sldRent.value = val;
                sldOtherOpex.value = val;
                sldMarketingSales.value = val;
                sldShippingDiscount.value = val;
                sldSupplierBonus.value = val;
            }

            updateUI();
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        document.querySelectorAll('.dropdown-trigger-container').forEach(container => {
            container.classList.remove('active');
        });
    });


    // --- 10. RESTORATION & BASE PLAN ACTIONS ---
    function resetSimulator() {
        // Reset state object
        simState = {
            revenuePct: 0,
            cogsPct: 0,
            opexPct: 0,
            shippingCostPct: 0,
            shippingRevPct: 0,
            laborPct: 0,
            advertisingPct: 0,
            packagingPct: 0,
            rentPct: 0,
            otherOpexPct: 0,
            marketingSalesPct: 0,
            shippingDiscountPct: 0,
            supplierBonusPct: 0,
            finIncomePct: 0,
            finExpensePct: 0
        };

        // Reset sliders DOM values
        sldRev.value = 0;
        sldCogs.value = 0;
        sldOpex.value = 0;
        
        sldShippingCost.value = 0;
        sldShippingRev.value = 0;
        sldLabor.value = 0;
        sldAdvertising.value = 0;
        sldPackaging.value = 0;
        sldRent.value = 0;
        sldOtherOpex.value = 0;
        sldMarketingSales.value = 0;
        sldShippingDiscount.value = 0;
        sldSupplierBonus.value = 0;
        
        sldFinInc.value = 0;
        sldFinExp.value = 0;

        updateUI();
    }

    btnResetAll.addEventListener('click', resetSimulator);

    // Toggle active classes on baseline buttons
    btnBasePlan.addEventListener('click', function() {
        btnBasePlan.classList.add('active');
        btnBaseActual.classList.remove('active');
        // Reset simulated values to baseline plan
        resetSimulator();
    });

    btnBaseActual.addEventListener('click', function() {
        btnBaseActual.classList.add('active');
        btnBasePlan.classList.remove('active');
        
        // Populate custom simulated values to represent a standard actual achievement case
        simState.revenuePct = 12;
        simState.cogsPct = -5; // optimized cogs
        simState.opexPct = 5;  // scaled opex
        
        simState.shippingCostPct = 8;
        simState.shippingRevPct = 10;
        simState.laborPct = 3;
        simState.advertisingPct = 15;
        simState.packagingPct = 5;
        simState.rentPct = 0;
        simState.otherOpexPct = 2;
        simState.marketingSalesPct = 10;
        simState.shippingDiscountPct = 0;
        simState.supplierBonusPct = 5;

        // Synchronize DOM elements
        sldRev.value = 12;
        sldCogs.value = -5;
        sldOpex.value = 5;

        sldShippingCost.value = 8;
        sldShippingRev.value = 10;
        sldLabor.value = 3;
        sldAdvertising.value = 15;
        sldPackaging.value = 5;
        sldRent.value = 0;
        sldOtherOpex.value = 2;
        sldMarketingSales.value = 10;
        sldShippingDiscount.value = 0;
        sldSupplierBonus.value = 5;

        updateUI();
    });

    // Helper to switch active tab class
    function setActiveTab(tabId) {
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        const activeTab = document.getElementById(tabId);
        if (activeTab) {
            activeTab.classList.add('active');
        }
    }

    // Make tabs interactive: scroll nicely to relevant charts/areas
    document.getElementById('tab-bep').addEventListener('click', function(e) {
        e.preventDefault();
        setActiveTab('tab-bep');
        document.querySelector('.charts-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    
    document.getElementById('tab-forecast').addEventListener('click', function(e) {
        e.preventDefault();
        setActiveTab('tab-forecast');
        document.querySelector('.charts-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.getElementById('tab-dashboard').addEventListener('click', function(e) {
        e.preventDefault();
        setActiveTab('tab-dashboard');
        document.querySelector('.metrics-grid').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.getElementById('tab-simulator').addEventListener('click', function(e) {
        e.preventDefault();
        setActiveTab('tab-simulator');
        document.querySelector('.section-divider').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Auto-update active tab on manual page scrolling using IntersectionObserver
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '-10% 0px -40% 0px', // Trigger near center/upper area
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    if (id === 'metrics-container') {
                        setActiveTab('tab-dashboard');
                    } else if (id === 'chart-profitability-container') {
                        setActiveTab('tab-forecast');
                    } else if (id === 'chart-cost-bep-container') {
                        setActiveTab('tab-bep');
                    } else if (id === 'simulator-inputs-container') {
                        setActiveTab('tab-simulator');
                    }
                }
            });
        }, observerOptions);

        // Bind DOM sections with custom IDs for observing
        const metricsGrid = document.querySelector('.metrics-grid');
        if (metricsGrid) {
            metricsGrid.id = 'metrics-container';
            observer.observe(metricsGrid);
        }

        const chartProfitability = document.querySelector('.chart-container-box:first-child');
        if (chartProfitability) {
            chartProfitability.id = 'chart-profitability-container';
            observer.observe(chartProfitability);
        }

        const chartCostBep = document.querySelector('.chart-container-box:last-child');
        if (chartCostBep) {
            chartCostBep.id = 'chart-cost-bep-container';
            observer.observe(chartCostBep);
        }

        const inputsGrid = document.querySelector('.section-divider');
        if (inputsGrid) {
            inputsGrid.id = 'simulator-inputs-container';
            observer.observe(inputsGrid);
        }
    }


    // --- 11. INITIALIZATION RUN ---
    initCharts();
    updateUI(); // Run first complete render
});
