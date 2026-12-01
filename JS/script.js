const piloti = [
  "Fernando Alonso",
  "Lando Norris",
  "Lewis Hamilton",
  "Isack Hadjar",
  "Max Verstappen",
  "Carlos Sainz",
  "Kimi Antonelli",
  "Oscar Piastri",
  "Charles Leclerc",
  "Nico Hulkenberg",
  "George Russell"
];

const tempi = [
  80.220,
  78.774,
  78.710,
  79.103,
  78.452,
  79.650,
  78.215,
  79.002,
  78.891,
  79.002,
  78.603
];

let bottoneElaboraGara = document.getElementById("bottoneElaboraGara");
bottoneElaboraGara.addEventListener("click", function() {
    scrivi(piloti, tempi);
})

function scrivi(vettorePiloti, vettoreTempi) {
    let statisticheGara = document.getElementById("statisticheGara");
    let numeroPiloti = document.getElementById("numeroPiloti");
    let tempoMedio = document.getElementById("tempoMedio");
    let pilotaPiùVeloce = document.getElementById("pilotaPiùVeloce");
    
    statisticheGara.classList.remove("d-none");
    numeroPiloti.innerHTML = vettorePiloti.length + "Piloti in gara";
    tempoMedio.innerHTML = "TEMPO MEDIO " + media(vettoreTempi).toFixed(3) + "s";
    pilotaPiùVeloce.innerHTML = "Il pilota più veloce è " + vettorePiloti[indiceMinimo(vettoreTempi)] + " (" + vettoreTempi[indiceMinimo(vettoreTempi)] + "s)";
}

function media(vettoreTempi) {
    let totaleTempi = 0;

    for(let i = 0; i < vettoreTempi.length; i++) {
        totaleTempi += vettoreTempi[i];
    }

    return totaleTempi / vettoreTempi.length;
}

function indiceMinimo(vettoreTempi) {
    return vettoreTempi.indexOf(Math.min.apply(null, vettoreTempi));
}