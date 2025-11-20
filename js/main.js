const varme = document.querySelector("#hotspotVarme");
const vand = document.querySelector("hotspotVand");
const snude = document.querySelector("hotspotSnude");

document.querySelector("#hotspotVarme").addEventListener("mouseover", mouseOverHead);

document.querySelector("#hotspotVarme").addEventListener("mouseout", mouseOutHead);

document.querySelector("#hotspotVarme").addEventListener("click", clickHead);

function mouseOverHead() {
  console.log("mouseOverHead");

  document.querySelector("#hotspotVarme").style.fill = "orange";
}

function mouseOutHead() {
  console.log("mouseOutHead");
  document.querySelector("#hotspotVarme").style.fill = "red";
}

document.querySelector("#hotspotVarme").addEventListener("click", clickHead);
function clickHead() {
  console.log("clickHead");
  document.querySelector(".info-text > h2").textContent = "Varmen stiger!";
  document.querySelector(".placeholder").textContent = "Sørg for at din bulldog...";
  document.querySelector("#efficiency").innerHTML = `<h3>Pas på din bulldog i varmen!</h3>
  <p></p>`;
  document.querySelector("#requirement").innerHTML = `<h3></h3>
  <p>Bulldogs tåler næsten ingen varme. Deres krop overopheder hurtigt, og det kan blive livsfarligt på få minutter. Flyt straks i skygge og kontakt dyrlæge ved tegn på sløvhed eller voldsom vejrtrækning.</p>`;
}
/******** hotspot 2 */

console.log(document.querySelector("#hotspotVand"));

document.querySelector("#hotspotVand").addEventListener("mouseover", mouseOverVand);

function mouseOverVand() {
  console.log("mouseOverVand");

  document.querySelector("#hotspotVand").style.fill = "orange";
}

document.querySelector("#hotspotVand").addEventListener("mouseout", mouseOutVand);
function mouseOutVand() {
  document.querySelector("#hotspotVand").style.fill = "red)";
}

function mouseOutVand() {
  console.log("mouseOutVand");
  document.querySelector("#hotspotVand").style.fill = "red";
}

document.querySelector("#hotspotVand").addEventListener("click", clickVand);
function clickVand() {
  console.log("clickVand");
  document.querySelector(".info-text > h2").textContent = "Husk altid vand til din bulldog";
  document.querySelector(".placeholder").textContent = "Sørg for at din bulldog...";
  document.querySelector("#efficiency").innerHTML = `<h3>Husk vand i varmen</h3>`;
  document.querySelector("#requirement").innerHTML = `
  <p>Bulldogs mister hurtigt væske og kan blive alvorligt dehydrerede i varmen. Sørg altid for rigeligt frisk vand, og søg skygge hvis hunden virker sløv eller nægter at drikke.</p>`;
}
/******** hotspot 3 */
console.log(document.querySelector("#hotspotSnude"));

document.querySelector("#hotspotSnude").addEventListener("mouseover", mouseOverSnude);

function mouseOverSnude() {
  console.log("mouseOverSnude");

  document.querySelector("#hotspotSnude").style.fill = "orange";
}

document.querySelector("#hotspotSnude").addEventListener("mouseout", mouseOutSnude);
function mouseOutSnude() {
  document.querySelector("#hotspotSnude").style.fill = "red)";
}

function mouseOutSnude() {
  console.log("mouseOutSnude");
  document.querySelector("#hotspotSnude").style.fill = "red";
}

document.querySelector("#hotspotSnude").addEventListener("click", clickSnude);
function clickSnude() {
  console.log("clickSnude");
  document.querySelector(".info-text > h2").textContent = "Husk altid vand til din bulldog";
  document.querySelector(".placeholder").textContent = "Sørg for at din bulldog...";
  document.querySelector("#efficiency").innerHTML = `<h3>Bulldogs har en meget kort snude</h3>`;
  document.querySelector("#requirement").innerHTML = `
  <p>Bulldogs har en meget kort snude, som gør det svært for dem at komme af med varmen. De kan hurtigt få vejrtrækningsproblemer – hold hunden kølig og undgå anstrengelse i varme omgivelser.</p>`;
}

/******** funktion */
