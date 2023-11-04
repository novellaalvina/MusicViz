// let songs;
// let artistsDictionary;
// class SongsHeat{
//     /**
//     * Creates a Tree Object
//     * Populates a single attribute that contains a list (array) of Node objects to be used by the other functions in this class
//     * @param {json} data - json
//     */
//    constructor(data) {
//      this.ArtistsDictionary = {
//         "2005": [],
//         "2010": [],
//         "2015": [],
//         "2020": []
//      }
     
//      // make songFeature object for each song
//      for (const key in data) {
//          const songObj = data[key];
//          let year = Number(songObj["billboard_year"]);
//          let yearRange = 2000 + year % 100 - year % 5;
//          this.ArtistsDictionary[yearRange] = this.ArtistsDictionary[yearRange].concat(songObj["artists"]);
//      }
//    }
//  }

// function fetchJSONFile (path, callback) {
//     const httpRequest = new XMLHttpRequest();
//     httpRequest.onreadystatechange = function () {
//       if (httpRequest.readyState === 4) {
//         if (httpRequest.status === 200) {
//           const data = JSON.parse(httpRequest.responseText);
//           if (callback) callback(data);
//         }
//       }
//     };
//     httpRequest.open('GET', path);
//     httpRequest.send();
//   }
  
  // call fetchJSONFile
  // this is the function executed as a callback when parsing is done
//   fetchJSONFile('Data/songs.json', function (data) {
//     let songsHeat = new SongsHeat(data);
//     artistsDictionary = songsHeat.ArtistsDictionary;
//   });

     

    //  function generateGenreDictionary(data) {
    //     const dictionary = {
    //         "2005": {},
    //         "2010": {},
    //         "2015": {},
    //         "2020": {}
    //     }

    //     for (const key in artistsDictionary) {
    //         for (const artist in artistsDictionary[key]) {
    //             let genreList = data[artistsDictionary[key][artist]]["genres"];
    //             for (const genre in genreList) {
    //                 dictionary[key][genreList[genre]] = dictionary[key][genreList[genre]] > 0 ?  dictionary[key][genreList[genre]] + 1 : 1;
    //             }
    //         }
    //     }
    //     return dictionary
    //  }

    //-------------------------------

    // function fetchGenreDetails(callback) {
    //     const httpReq = new XMLHttpRequest();
    //     httpReq.onreadystatechange = function () {
    //         if (httpReq.readyState === 4) {
    //             if (httpReq.status === 200) {
    //                 const data = JSON.parse(httpReq.responseText);
    //                 if (callback) callback(data);
    //             }
    //         }
    //         };
    //         httpReq.open('GET', 'Data/genreDistribution.json');
    //         httpReq.send();
    //  }

    // function fixGenreDictionary(genreDict) {
    //     const genreList = [];
    //     for (const key in genreDict) {
    //         for (const genre in genreDict[key]) {
    //             genreList.push(genre);
    //         }
    //     }
    //     const uniqueGenre = [...new Set(genreList)];

    //     for (const key in genreDict) {
    //         for (const unique in uniqueGenre) {
    //             if (!(uniqueGenre[unique] in genreDict[key])) {
    //                 genreDict[key][uniqueGenre[unique]] = 0;
    //             }
    //         }
    //     }

    //     return genreDict;
    // }

    //  fetchGenreDetails(function (data) {
    //     genreDictionary = fixGenreDictionary(data);
    //     console.log(genreDictionary);
    //  });


const margin = {top: 100, right: 100, bottom: 100, left: 100},
width = 700 - margin.left - margin.right,
height = 700 - margin.top - margin.bottom;
  
  // append the svg object to the body of the page
const svg = d3.select("#heatMap")
              .append("svg")
              .attr("width", width + margin.left + margin.right)
              .attr("height", height + margin.top + margin.bottom)
              .append("g")
              .attr("transform", `translate(${margin.left},${margin.top})`);

// Labels of row and columns
var myGroups = ["1950-1960", "1960-1970", "1970-1980", "1980-1990", "1990-2000", "2000-2010", "2010-2020"]
var myVars = ["blues", "country", "hip hop", "jazz", "pop", "reggae", "rock"]

// Build X scales and axis:
const x = d3.scaleBand()
            .range([ 0, width ])
            .domain(myGroups)
            .padding(0.01);
          
svg.append("g")
   .attr("transform", `translate(0, ${height})`)
   .call(d3.axisBottom(x))

// Build X scales and axis:
const y = d3.scaleBand()
            .range([ height, 0 ])
            .domain(myVars)
            .padding(0.01);

svg.append("g")
   .call(d3.axisLeft(y));

// Build color scale
const myColor = d3.scaleLinear()
                  .range(["white", "#fa3a05"])
                  .domain([0,1200])

//Read the data
d3.csv("Data/genreDistribution.csv").then( function(data) {

svg.selectAll()
   .data(data, function(d) {return d.group+':'+d.variable;})
   .join("rect")
   .attr("x", function(d) { return x(d.group) })
   .attr("y", function(d) { return y(d.variable) })
   .attr("width", x.bandwidth() )
   .attr("height", y.bandwidth() )
   .style("fill", function(d) { return myColor(d.value)} )
})