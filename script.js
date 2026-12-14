
// ==========================================
//          DIAMOND CLICKER 💎
// ==========================================

// VARIABLES
let count = 0;

let clickPower = 1;
let clickCost = 10;

let autoClickPower = 0;
let autoClickCost = 50;
let megaAutoCost = 500;

let totalEarned = 0;
let totalClicks = 0;
let totalUpgrades = 0;

let floatingEnabled = true;
let animationEnabled = true;

let prestigeLevel = 0;
let prestigeMultiplier = 1;

const PRESTIGE_REQUIREMENT = 1000000;


// ==========================================
//              PRODUCTEURS
// ==========================================

const producers = [
    {
        id: "miner",
        name: "Mineur",
        image: "mineur.png",
        description: "Un mineur qui extrait des diamants.",
        baseCost: 10,
        production: 1,
        owned: 0
    },
    {
        id: "expert",
        name: "Mineur expérimenté",
        image: "expert.png",
        description: "Un professionnel de l'extraction.",
        baseCost: 100,
        production: 5,
        owned: 0
    },
    {
        id: "drill",
        name: "Foreuse",
        image: "drill.png",
        description: "Une foreuse automatique.",
        baseCost: 500,
        production: 25,
        owned: 0
    },
    {
        id: "dynamite",
        name: "Dynamiteur",
        image: "dynamite.png",
        description: "Un expert des explosions.",
        baseCost: 2500,
        production: 100,
        owned: 0
    },
    {
        id: "factory",
        name: "Mine industrielle",
        image: "factory.png",
        description: "Une installation gigantesque.",
        baseCost: 10000,
        production: 500,
        owned: 0
    }
];


// ==========================================
//              ELEMENTS HTML
// ==========================================

const $ = id => document.getElementById(id);

const diamondElement = $("diamond");

const clickButtonElement = $("clickButton");
const autoClickButtonElement = $("autoClickButton");
const megaAutoButtonElement = $("megaAutoButton");


// ==========================================
//                  OUTILS
// ==========================================

function formatNumber(number) {
    return Math.floor(number).toLocaleString("fr-FR");
}


function getTotalProduction() {

    let production = autoClickPower;

    producers.forEach(producer => {
        production += producer.owned * producer.production;
    });

    return production * prestigeMultiplier;
}


function getProducerCost(producer) {

    return Math.round(
        producer.baseCost * Math.pow(1.15, producer.owned)
    );
}


// ==========================================
//       ACTUALISATION BOUTONS BOUTIQUE
// ==========================================

function updateProducerButtonStates() {

    producers.forEach(producer => {

        const button = document.querySelector(
            `[data-producer="${producer.id}"]`
        );

        if (!button) return;

        const cost = getProducerCost(producer);

        button.disabled = count < cost;

    });
}


// ==========================================
//              AFFICHAGE
// ==========================================

function updateDisplay() {

    const production = getTotalProduction();

    // COMPTEURS
    if ($("topCount")) {
        $("topCount").textContent = formatNumber(count);
    }

    if ($("mainCount")) {
        $("mainCount").textContent = formatNumber(count);
    }

    // GAIN PAR CLIC
    if ($("currentGain")) {
        $("currentGain").textContent =
            formatNumber(clickPower * prestigeMultiplier);
    }

    // PRODUCTION AUTOMATIQUE
    if ($("autoDisplay")) {
        $("autoDisplay").textContent =
            formatNumber(production);
    }

    // PUISSANCE DU CLIC
    if ($("clickPower")) {
        $("clickPower").textContent =
            "Puissance du clic : " +
            formatNumber(clickPower * prestigeMultiplier);
    }

    if ($("clickCost")) {
        $("clickCost").textContent =
            "Coût : " + formatNumber(clickCost) + " 💎";
    }

    // AUTO CLICK
    if ($("autoClickPower")) {
        $("autoClickPower").textContent =
            "Auto-click : " + autoClickPower;
    }

    if ($("autoClickCost")) {
        $("autoClickCost").textContent =
            "Coût : " + formatNumber(autoClickCost) + " 💎";
    }

    // SUPER AUTO CLICK
    if ($("megaAutoPower")) {
        $("megaAutoPower").textContent =
            "Super auto-click : " + autoClickPower;
    }

    if ($("megaAutoCost")) {
        $("megaAutoCost").textContent =
            "Coût : " + formatNumber(megaAutoCost) + " 💎";
    }

    // PRODUCTION MINE
    document.querySelectorAll("#mineProduction").forEach(element => {
        element.textContent =
            formatNumber(production) + " 💎/s";
    });

    // NOMBRE DE TRAVAILLEURS
    const minerCount = producers.reduce(
        (total, producer) => total + producer.owned,
        0
    );

    if ($("minerCount")) {
        $("minerCount").textContent = formatNumber(minerCount);
    }

    // STATISTIQUES
    const stats = {
        statCount: count,
        statEarned: totalEarned,
        statClicks: totalClicks,
        statPower: clickPower * prestigeMultiplier,
        statAuto: production,
        statUpgrades: totalUpgrades
    };

    Object.entries(stats).forEach(([id, value]) => {

        if ($(id)) {
            $(id).textContent = formatNumber(value);
        }

    });

    // BOUTONS AMELIORATIONS
    if (clickButtonElement) {
        clickButtonElement.disabled = count < clickCost;
    }

    if (autoClickButtonElement) {
        autoClickButtonElement.disabled = count < autoClickCost;
    }

    if (megaAutoButtonElement) {
        megaAutoButtonElement.disabled = count < megaAutoCost;
    }

    // IMPORTANT : PAS DE updateMine() ICI !
    updateProducerButtonStates();

    updatePrestige();
}


// ==========================================
//              SAUVEGARDE
// ==========================================

function sauvegarder() {

    const save = {

        count,
        clickPower,
        clickCost,

        autoClickPower,
        autoClickCost,
        megaAutoCost,

        totalEarned,
        totalClicks,
        totalUpgrades,

        floatingEnabled,
        animationEnabled,

        prestigeLevel,
        prestigeMultiplier,

        producers: producers.map(producer => ({
            id: producer.id,
            owned: producer.owned
        }))

    };

    localStorage.setItem(
        "diamondClickerSave",
        JSON.stringify(save)
    );
}


// ==========================================
//              CHARGEMENT
// ==========================================

function charger() {

    const saved = localStorage.getItem("diamondClickerSave");

    if (saved) {

        try {

            const data = JSON.parse(saved);

            count = data.count ?? 0;

            clickPower = data.clickPower ?? 1;
            clickCost = data.clickCost ?? 10;

            autoClickPower = data.autoClickPower ?? 0;
            autoClickCost = data.autoClickCost ?? 50;
            megaAutoCost = data.megaAutoCost ?? 500;

            totalEarned = data.totalEarned ?? 0;
            totalClicks = data.totalClicks ?? 0;
            totalUpgrades = data.totalUpgrades ?? 0;

            floatingEnabled = data.floatingEnabled ?? true;
            animationEnabled = data.animationEnabled ?? true;

            prestigeLevel = data.prestigeLevel ?? 0;

            prestigeMultiplier =
                data.prestigeMultiplier ?? Math.pow(2, prestigeLevel);

            if (Array.isArray(data.producers)) {

                data.producers.forEach(savedProducer => {

                    const producer = producers.find(
                        p => p.id === savedProducer.id
                    );

                    if (producer) {
                        producer.owned = Math.max(
                            0,
                            Math.floor(Number(savedProducer.owned) || 0)
                        );
                    }

                });

            }

        } catch (error) {

            console.error("Erreur de chargement :", error);

        }

    }

    if ($("floatingToggle")) {
        $("floatingToggle").checked = floatingEnabled;
    }

    if ($("animationToggle")) {
        $("animationToggle").checked = animationEnabled;
    }

    updateDiamondColor();

    updateDisplay();

    // UNE SEULE CONSTRUCTION DE LA MINE
    updateMine();
}

// ==========================================
//              COULEUR DIAMANT
// ==========================================

function updateDiamondColor() {

    if (!diamondElement) return;

    const colors = [
        "#249dff",
        "#a855f7",
        "#ff4fd8",
        "#ffae42",
        "#55ffb0",
        "#ff5555"
    ];

    const color = colors[prestigeLevel % colors.length];

    diamondElement.style.filter =
        `drop-shadow(0 0 20px ${color})`;
}


// ==========================================
//              ANIMATION DIAMANT
// ==========================================

function diamondAnimation() {

    if (!animationEnabled || !diamondElement) return;

    diamondElement.classList.remove("diamond-pop");

    void diamondElement.offsetWidth;

    diamondElement.classList.add("diamond-pop");
}


// ==========================================
//              NOMBRE FLOTTANT
// ==========================================

function showFloatingNumber(amount) {

    if (!animationEnabled || !diamondElement) return;

    const rect = diamondElement.getBoundingClientRect();

    const number = document.createElement("div");

    number.className = "floating-number";

    number.textContent = "+" + formatNumber(amount) + " 💎";

    number.style.left =
        rect.left + rect.width / 2 + "px";

    number.style.top =
        rect.top + rect.height / 2 + "px";

    document.body.appendChild(number);

    setTimeout(() => number.remove(), 900);
}


// ==========================================
//              DIAMANTS FLOTTANTS
// ==========================================

function createDiamond() {

    if (!floatingEnabled) return;

    const diamond = document.createElement("img");

    diamond.src = "Diamond.png";

    diamond.className = "floating-diamond";

    diamond.style.left = Math.random() * 90 + "vw";

    diamond.style.width =
        Math.random() * 20 + 15 + "px";

    document.body.appendChild(diamond);

    setTimeout(() => diamond.remove(), 3000);
}


// ==========================================
//              CLIC DIAMANT
// ==========================================

function increaseCount() {

    const gain = clickPower * prestigeMultiplier;

    count += gain;

    totalEarned += gain;

    totalClicks++;

    showFloatingNumber(gain);

    diamondAnimation();

    createDiamond();

    updateDisplay();

    sauvegarder();
}


if (diamondElement) {
    diamondElement.addEventListener("click", increaseCount);
}


// ==========================================
//              AMELIORATION CLIC
// ==========================================

function increaseClickPower() {

    if (count < clickCost) return;

    count -= clickCost;

    clickPower++;

    clickCost = Math.round(clickCost * 1.4);

    totalUpgrades++;

    updateDisplay();

    sauvegarder();
}


if (clickButtonElement) {
    clickButtonElement.addEventListener(
        "click",
        increaseClickPower
    );
}


// ==========================================
//              AUTO CLICK
// ==========================================

function increaseAutoClickPower() {

    if (count < autoClickCost) return;

    count -= autoClickCost;

    autoClickPower++;

    autoClickCost = Math.round(autoClickCost * 1.6);

    totalUpgrades++;

    updateDisplay();

    sauvegarder();
}


if (autoClickButtonElement) {
    autoClickButtonElement.addEventListener(
        "click",
        increaseAutoClickPower
    );
}


// ==========================================
//              SUPER AUTO CLICK
// ==========================================

function increaseMegaAuto() {

    if (count < megaAutoCost) return;

    count -= megaAutoCost;

    autoClickPower += 5;

    megaAutoCost = Math.round(megaAutoCost * 2.5);

    totalUpgrades++;

    updateDisplay();

    sauvegarder();
}


if (megaAutoButtonElement) {
    megaAutoButtonElement.addEventListener(
        "click",
        increaseMegaAuto
    );
}


// ==========================================
//              ACHAT TRAVAILLEURS
// ==========================================

function buyProducer(id) {

    const producer = producers.find(p => p.id === id);

    if (!producer) return;

    const cost = getProducerCost(producer);

    if (count < cost) return;

    count -= cost;

    producer.owned++;

    totalUpgrades++;

    updateDisplay();

    // MISE A JOUR DE LA MINE UNIQUEMENT A L'ACHAT
    updateMine();

    sauvegarder();
}


// ==========================================
//              AFFICHAGE MINE
// ==========================================

function updateMine() {

    const visual = $("mineVisual");

    const list = $("producerList");


    // TRAVAILLEURS DANS LA MINE
    if (visual) {

        visual.innerHTML = producers.map(producer => {

            const workers = Array.from(
                { length: Math.min(producer.owned, 30) },
                () => `
                    <div class="mine-worker">

                        <img
                            src="${producer.image}"
                            alt="${producer.name}"
                            onerror="
                                this.style.display='none';
                                this.nextElementSibling.style.display='block';
                            "
                        >

                        <span class="worker-fallback">
                            ${producer.name}
                        </span>

                    </div>
                `
            ).join("");

            return `
                <div class="mine-group">

                    <div class="mine-group-header">

                        <h3>${producer.name}</h3>

                        <span>
                            ${producer.owned} possédé(s)
                        </span>

                    </div>

                    <div class="mine-background">

                        ${
                            producer.owned > 0
                            ? workers
                            : `
                                <p class="empty-workers">
                                    Aucun travailleur pour le moment.
                                </p>
                            `
                        }

                    </div>

                </div>
            `;

        }).join("");

    }


    // BOUTIQUE
    if (list) {

        list.innerHTML = producers.map(producer => {

            const cost = getProducerCost(producer);

            return `
                <div class="producer-card">

                    <img
                        class="producer-image"
                        src="${producer.image}"
                        alt="${producer.name}"
                        onerror="this.style.display='none'"
                    >

                    <h3>${producer.name}</h3>

                    <p>${producer.description}</p>

                    <p>
                        Possédés : ${producer.owned}
                    </p>

                    <p>
                        Production :
                        ${formatNumber(producer.production * prestigeMultiplier)}
                        💎/s
                    </p>

                    <button
                        data-producer="${producer.id}"
                        ${count < cost ? "disabled" : ""}
                    >
                        Acheter ${formatNumber(cost)} 💎
                    </button>

                </div>
            `;

        }).join("");

    }

    updateProducerButtonStates();
}


// ==========================================
//              EVENEMENTS BOUTIQUE
// ==========================================

if ($("producerList")) {

    $("producerList").addEventListener("click", event => {

        const button = event.target.closest("[data-producer]");

        if (!button) return;

        buyProducer(button.dataset.producer);

    });

}

// ==========================================
//              SYSTEME PRESTIGE
// ==========================================

function updatePrestige() {

    const progress = Math.min(
        100,
        (count / PRESTIGE_REQUIREMENT) * 100
    );

    if ($("prestigeLevel")) {
        $("prestigeLevel").textContent = prestigeLevel;
    }

    if ($("prestigeMultiplier")) {
        $("prestigeMultiplier").textContent =
            "x" + prestigeMultiplier;
    }

    if ($("runEarned")) {
        $("runEarned").textContent = formatNumber(totalEarned);
    }

    if ($("prestigeRequirement")) {
        $("prestigeRequirement").textContent =
            formatNumber(PRESTIGE_REQUIREMENT) + " 💎";
    }

    if ($("prestigeProgressBar")) {
        $("prestigeProgressBar").style.width =
            progress + "%";
    }

    if ($("prestigeMessage")) {

        $("prestigeMessage").textContent =
            count >= PRESTIGE_REQUIREMENT
                ? "Tu peux maintenant effectuer un prestige !"
                : "Encore " +
                  formatNumber(PRESTIGE_REQUIREMENT - count) +
                  " diamants nécessaires.";

    }

    if ($("prestigeButton")) {
        $("prestigeButton").disabled =
            count < PRESTIGE_REQUIREMENT;
    }
}


// ==========================================
//              EFFECTUER PRESTIGE
// ==========================================

function doPrestige() {

    if (count < PRESTIGE_REQUIREMENT) return;

    const confirmation = confirm(
        "Effectuer un prestige ? Toute ta progression sera réinitialisée, mais ton multiplicateur sera doublé !"
    );

    if (!confirmation) return;

    prestigeLevel++;

    prestigeMultiplier *= 2;

    count = 0;

    clickPower = 1;
    clickCost = 10;

    autoClickPower = 0;
    autoClickCost = 50;

    megaAutoCost = 500;

    producers.forEach(producer => {
        producer.owned = 0;
    });

    totalUpgrades = 0;
    totalClicks = 0;

    updateDiamondColor();

    updateDisplay();

    updateMine();

    sauvegarder();

    alert(
        "Prestige réussi ! Ton multiplicateur est maintenant x" +
        prestigeMultiplier + " !"
    );
}


if ($("prestigeButton")) {

    $("prestigeButton").addEventListener(
        "click",
        doPrestige
    );

}


// ==========================================
//              PRODUCTION AUTOMATIQUE
// ==========================================

setInterval(() => {

    const production = getTotalProduction();

    if (production <= 0) return;

    count += production;

    totalEarned += production;

    // PAS DE RECONSTRUCTION DE LA MINE ICI
    updateDisplay();

    sauvegarder();

}, 1000);


// ==========================================
//              PARAMETRES
// ==========================================

// DIAMANTS FLOTTANTS

if ($("floatingToggle")) {

    $("floatingToggle").addEventListener(
        "change",
        function() {

            floatingEnabled = this.checked;

            sauvegarder();

        }
    );

}


// ANIMATIONS

if ($("animationToggle")) {

    $("animationToggle").addEventListener(
        "change",
        function() {

            animationEnabled = this.checked;

            sauvegarder();

        }
    );

}


// ==========================================
//              REINITIALISATION
// ==========================================

if ($("resetButton")) {

    $("resetButton").addEventListener(
        "click",
        () => {

            const confirmation = confirm(
                "Veux-tu vraiment supprimer toute ta progression, prestige compris ?"
            );

            if (!confirmation) return;

            localStorage.removeItem("diamondClickerSave");

            count = 0;

            clickPower = 1;
            clickCost = 10;

            autoClickPower = 0;
            autoClickCost = 50;

            megaAutoCost = 500;

            totalEarned = 0;
            totalClicks = 0;
            totalUpgrades = 0;

            prestigeLevel = 0;
            prestigeMultiplier = 1;

            floatingEnabled = true;
            animationEnabled = true;

            producers.forEach(producer => {
                producer.owned = 0;
            });

            if ($("floatingToggle")) {
                $("floatingToggle").checked = true;
            }

            if ($("animationToggle")) {
                $("animationToggle").checked = true;
            }

            updateDiamondColor();

            updateDisplay();

            updateMine();

            sauvegarder();

        }
    );

}


// ==========================================
//              DEMARRAGE DU JEU
// ==========================================

charger();

console.log("💎 Diamond Clicker chargé !");
