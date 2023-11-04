// Constants for the charts, that would be useful.
const CHART_WIDTH = 800;
const CHART_HEIGHT = 800;
const MARGIN = { left: 80, bottom: 20, top: 60, right: 20 };
const ANIMATION_DUATION = 300;
const features = ["nodeID", "danceability", "energy", "speechiness", "acousticness", "valence", "tempo"]

const selectElem = document.getElementById("song_dataset");
// When a new <option> is selected
selectElem.addEventListener("change", () => {
  const index = selectElem.selectedIndex;
  var selectedText = selectElem.options[selectElem.selectedIndex].text;
});

const radialScale = d3.scaleLinear()
  .domain([0, 10])
  .range([0, 250]);
const ticks = [2, 4, 6, 8, 10];

const line = d3.line()
    .x(d => d.x)
    .y(d => d.y);

function angleToCoordinate(angle, value){
  let x = Math.cos(angle) * radialScale(value);
  let y = Math.sin(angle) * radialScale(value);
  return {"x": (CHART_WIDTH / 4)+MARGIN.left+MARGIN.right + x, "y": (CHART_HEIGHT / 4)+MARGIN.top+MARGIN.bottom - y};
}

const featureData = features.map((f, i) => {
  let angle = (Math.PI / 2) + (2 * Math.PI * i / features.length);
  return {
      "name": f,
      "angle": angle,
      "line_coord": angleToCoordinate(angle, 10),
      "label_coord": angleToCoordinate(angle, 10.5)
  };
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

  svg.selectAll("circle")
      // .append("svg")
      .data(ticks)
      .join(
          enter => enter.append("circle")
              .attr("cx", (CHART_WIDTH / 4)+MARGIN.left+MARGIN.right)
              .attr("cy", (CHART_HEIGHT / 4)+MARGIN.top+MARGIN.bottom)
              .attr("fill", "none")
              .attr("stroke", "gray")
              .attr("r", d => radialScale(d))
      );

  // draw axis line
  svg.selectAll("line")
  .data(featureData)
  .join(
      enter => enter.append("line")
          .attr("x1", (CHART_WIDTH / 4)+MARGIN.left+MARGIN.right)
          .attr("y1", (CHART_HEIGHT / 4)+MARGIN.top+MARGIN.bottom)
          .attr("x2", d => d.line_coord.x)
          .attr("y2", d => d.line_coord.y)
          .attr("stroke","black")
  );

  // draw axis label
  svg.selectAll("label")
  .data(featureData)
  .join(
      enter => enter.append("text")
          .attr("x", d => d.label_coord.x)
          .attr("y", d => d.label_coord.y)
          .text(d => d.name)
  );
}

function getPathCoordinates(data_point){
  let coordinates = [];
  for (var i = 0; i < features.length; i++){
      let ft_name = features[i];
      let angle = (Math.PI / 2) + (2 * Math.PI * i / features.length);
      coordinates.push(angleToCoordinate(angle, data_point[ft_name]));
  }
  return coordinates;
}

function constructScales(data, width, selectedMetric) {
  const valueScale = d3
    .scaleLinear()
    .range([MARGIN.left, width - MARGIN.right])
    .domain([0, d3.max(data, (d) => d[selectedMetric])]);
  return { valueScale };
}

function scalingRange(){
  // Get all data-point elements
  const dataPoints = document.querySelectorAll('.data-point');

  // Set the range of each element (adjust as needed)
  const ranges = [1.0, 1.0, 1.0, 1.0];

  // Assign data values to data-point elements and adjust their size
  dataPoints.forEach((dataPoint, index) => {
      const value = parseFloat(dataPoint.getAttribute('data-value'));
      const range = ranges[index];
      const size = (value / range) * 100; // Adjust the scaling as needed
      dataPoint.style.width = `${size}px`;
      dataPoint.style.height = `${size}px`;
      dataPoint.textContent = (value * 100).toFixed(0) + '%'; // Display as a percentage
  });
}

setup()

// call fetchJSONFile
// this is the function executed as a callback when parsing is done
fetchJSONFile('Data/song_features.json', function (data) {
  const allSongFeatures = new Songs(data)
});