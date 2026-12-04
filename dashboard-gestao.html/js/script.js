(function () {
    "use strict";
  
    const KPI_BY_PERIOD = {
      "7d": {
        kpi1: { value: "R$ 38.450", trend: "+8,2%", meta: "Meta semanal: R$ 35.500" },
        kpi2: { value: "38", trend: "-4,1%", meta: "9 críticos aguardando triagem" },
        kpi3: { value: "95,1%", trend: "+1,4%", meta: "Alvo acordado: 92,0%" },
        kpi4: { value: "214", trend: "+2", meta: "4 novos contratos na semana" }
      },
      "30d": {
        kpi1: { value: "R$ 148.920", trend: "+12,4%", meta: "Meta mensal: R$ 135.000" },
        kpi2: { value: "38", trend: "-4,1%", meta: "9 críticos aguardando triagem" },
        kpi3: { value: "94,6%", trend: "+2,8%", meta: "Alvo acordado: 92,0%" },
        kpi4: { value: "214", trend: "+6", meta: "18 renovações neste mês" }
      },
      "90d": {
        kpi1: { value: "R$ 429.800", trend: "+15,0%", meta: "Meta trimestral: R$ 405.000" },
        kpi2: { value: "38", trend: "-6,3%", meta: "Média trimestral sob controle" },
        kpi3: { value: "93,9%", trend: "+2,1%", meta: "Alvo acordado: 92,0%" },
        kpi4: { value: "214", trend: "+19", meta: "Retenção acumulada de 96,4%" }
      }
    };
  
    function setText(id, text) {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = text;
      }
    }
  
    function applyPeriodData(period) {
      const data = KPI_BY_PERIOD[period] || KPI_BY_PERIOD["30d"];
  
      setText("kpi1Value", data.kpi1.value);
      setText("kpi1Trend", data.kpi1.trend);
      setText("kpi1Meta", data.kpi1.meta);
  
      setText("kpi2Value", data.kpi2.value);
      setText("kpi2Trend", data.kpi2.trend);
      setText("kpi2Meta", data.kpi2.meta);
  
      setText("kpi3Value", data.kpi3.value);
      setText("kpi3Trend", data.kpi3.trend);
      setText("kpi3Meta", data.kpi3.meta);
  
      setText("kpi4Value", data.kpi4.value);
      setText("kpi4Trend", data.kpi4.trend);
      setText("kpi4Meta", data.kpi4.meta);
  
      document.dispatchEvent(
        new CustomEvent("visualtec:periodChange", {
          detail: {
            period: period,
            chartContainers: {
              receita: "#graficoReceitaContainer",
              status: "#graficoStatusContainer"
            }
          }
        })
      );
    }
  
    function initPeriodFilters() {
      const buttons = document.querySelectorAll(".vt-filter-btn[data-period]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (item) {
            item.classList.remove("active");
          });
          btn.classList.add("active");
          applyPeriodData(btn.getAttribute("data-period"));
        });
      });
    }
  
    function initRefreshButton() {
      const refreshBtn = document.getElementById("btnAtualizarPainel");
      if (!refreshBtn) {
        return;
      }
  
      refreshBtn.addEventListener("click", function () {
        const activeBtn = document.querySelector(".vt-filter-btn.active[data-period]");
        const currentPeriod = activeBtn ? activeBtn.getAttribute("data-period") : "30d";
        applyPeriodData(currentPeriod);
      });
    }
  
    document.addEventListener("DOMContentLoaded", function () {
      initPeriodFilters();
      initRefreshButton();
      applyPeriodData("30d");
    });
  })();