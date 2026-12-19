// TRADING MONITOR
// Applicazione finanziaria

const TradingMonitor = {

    name: "Trading Monitor",
    version: "1.0.0",

    status: "online",

    init() {
        console.log("Trading Monitor avviato!");
        console.log("Versione:", this.version);
    },

    formatPrice(value) {
        return new Intl.NumberFormat("it-IT", {
            style: "currency",
            currency: "USD"
        }).format(value);
    },

    formatPercentage(value) {
        return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
    }

};

TradingMonitor.init();
