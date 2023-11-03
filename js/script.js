// Constants for the charts, that would be useful.
const CHART_WIDTH = 500;
const CHART_HEIGHT = 250;
const MARGIN = { left: 50, bottom: 20, top: 20, right: 20 };
const ANIMATION_DUATION = 300;

const selectElem = document.getElementById("song_dataset");
// When a new <option> is selected
selectElem.addEventListener("change", () => {
  const index = selectElem.selectedIndex;
  var selectedText = selectElem.options[selectElem.selectedIndex].text;
});

/**
* Requests the file and executes a callback with the parsed result once
* it is available
* @param {string} path - The path to the file.
* @param {function} callback - The callback function to execute once the result is available
*/
function fetchJSONFile (path, callback) {
    const httpRequest = new XMLHttpRequest();
    httpRequest.onreadystatechange = function () {
      if (httpRequest.readyState === 4) {
        if (httpRequest.status === 200) {
          const data = JSON.parse(httpRequest.responseText);
          if (callback) callback(data);
        }
      }
    };
    httpRequest.open('GET', path);
    httpRequest.send();
}

function setup(){
  let svg = d3.select("body").append("svg")
      .attr("width", CHART_WIDTH)
      .attr("height", CHART_HEIGHT);
  
  let radialScale = d3.scaleLinear()
  .domain([0, 10])
  .range([0, 250]);
  
  svg.selectAll("circle")
    .data(ticks)
    .join(
        enter => enter.append("circle")
            .attr("cx", width / 2)
            .attr("cy", height / 2)
            .attr("r", d => radialScale(d))
    );

}

// call fetchJSONFile
// this is the function executed as a callback when parsing is done
fetchJSONFile('Data/song_features.json', function (data) {
  const allSongFeatures = new Songs(data)
});