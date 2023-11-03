// Constants for the charts, that would be useful.
const CHART_WIDTH = 800;
const CHART_HEIGHT = 800;
const MARGIN = { left: 50, bottom: 20, top: 40, right: 20 };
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
  let ticks = [2, 4, 6, 8, 10];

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
}

// function angleToCoordinate(angle, value){
//   let x = Math.cos(angle) * radialScale(value);
//   let y = Math.sin(angle) * radialScale(value);
//   return {"x": width / 2 + x, "y": height / 2 - y};
// }

// function constructScales(data, width, height, selectedMetric) {
//   console.log(data.map((d) => d.date));
//   console.log(d3.max(data, (d) => d[selectedMetric]));
//   const xScale = d3
//     .scaleBand()
//     .range([MARGIN.left, width - MARGIN.right])
//     .domain(data.map((d) => d.date))
//     .padding(0.2);

//   const yScale = d3
//     .scaleLinear()
//     .range([height - MARGIN.bottom, MARGIN.top])
//     .domain([0, d3.max(data, (d) => d[selectedMetric])]);

//   return { xScale, yScale };
// }

// function scalingRange(){
//   // Get all data-point elements
//   const dataPoints = document.querySelectorAll('.data-point');

//   // Set the range of each element (adjust as needed)
//   const ranges = [1.0, 1.0, 1.0, 1.0];

//   // Assign data values to data-point elements and adjust their size
//   dataPoints.forEach((dataPoint, index) => {
//       const value = parseFloat(dataPoint.getAttribute('data-value'));
//       const range = ranges[index];
//       const size = (value / range) * 100; // Adjust the scaling as needed
//       dataPoint.style.width = `${size}px`;
//       dataPoint.style.height = `${size}px`;
//       dataPoint.textContent = (value * 100).toFixed(0) + '%'; // Display as a percentage
//   });
// }

setup()
// call fetchJSONFile
// this is the function executed as a callback when parsing is done
fetchJSONFile('Data/song_features.json', function (data) {
  const allSongFeatures = new Songs(data)
});