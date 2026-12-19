
const TradingMonitor = {
    name: "Trading Monitor",
    version: "1.0.0",

    async loadMarkets() {
        const status = document.getElementById("status");

        try {
            status.textContent = "Connessione...";

            const response = await fetch(
                "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true"
            );

            if (!response.ok) {
                throw new Error("Errore API: " + response.status);
            }

            const data = await response.json();

            document.getElementById("bitcoin").textContent =
                "$" + data.bitcoin.usd.toLocaleString("en-US");

            document.getElementById("ethereum").textContent =
                "$" + data.ethereum.usd.toLocaleString("en-US");

            status.textContent = "Online";

        } catch (error) {
            console.error(error);
            status.textContent = "Connessione non disponibile";
        }
    }
};

TradingMonitor.loadMarkets();

setInterval(() => {
    TradingMonitor.loadMarkets();
}, 60000);

