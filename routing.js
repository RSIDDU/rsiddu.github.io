document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".routing-button");

    if (buttons.length === 0) {
        return;
    }

    const stages = {

        initial: {

            selected: ["link14", "link45", "link35"],

            failed: [],

            nextHop: "R4",

            cost: "25",

            status: "Reachable",

            description:
                "The lowest-cost route from R1 to R3 is " +
                "R1 → R4 → R5 → R3. The total cost is " +
                "5 + 15 + 5 = 25."

        },

        failure: {

            selected: ["link12", "link23"],

            failed: ["link45"],

            nextHop: "R2",

            cost: "30",

            status: "Reachable",

            description:
                "The link between R4 and R5 fails. " +
                "The controller selects the alternative route " +
                "R1 → R2 → R3, with a total cost of 30."

        },

        partition: {

            selected: [],

            failed: ["link45", "link23"],

            nextHop: "None",

            cost: "N/A",

            status: "Unreachable",

            description:
                "The R2–R3 link also fails, dividing the " +
                "network into two disconnected components. " +
                "R3 becomes unreachable from R1. The old " +
                "forwarding entry is replaced."

        },

        recovery: {

            selected: ["link14", "link45", "link35"],

            failed: [],

            nextHop: "R4",

            cost: "25",

            status: "Reachable",

            description:
                "Both failed links are restored at their " +
                "original costs. The controller recomputes " +
                "forwarding state and the lowest-cost route " +
                "through R4 becomes available again."

        }

    };


    function updateSimulation(stageName) {

        const stage = stages[stageName];

        if (!stage) {
            return;
        }

        document.querySelectorAll(".network-link")
            .forEach(link => {

                link.classList.remove("selected", "failed");

            });


        stage.selected.forEach(id => {

            document.getElementById(id)
                .classList.add("selected");

        });


        stage.failed.forEach(id => {

            document.getElementById(id)
                .classList.add("failed");

        });


        document.getElementById("next-hop")
            .textContent = stage.nextHop;

        document.getElementById("route-cost")
            .textContent = stage.cost;


        const statusElement =
            document.getElementById("route-status");

        statusElement.textContent = stage.status;

        statusElement.style.color =
            stage.status === "Reachable"
                ? "#15803d"
                : "#dc2626";


        document.getElementById("routing-description")
            .textContent = stage.description;


        buttons.forEach(button => {

            const isActive =
                button.dataset.stage === stageName;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    buttons.forEach(button => {

        button.addEventListener("click", () => {

            updateSimulation(button.dataset.stage);

        });

    });


    updateSimulation("initial");

});