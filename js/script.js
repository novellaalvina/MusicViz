async function loadData () {
    // const artistsData = await d3.json('Data/artist_details.csv');
    const songsData = await d3.json('Data/songs.json');
    const songsFeaturesData = await d3.json('Data/song_features.json');
    const heatMapData = await d3.csv("Data/genreDistribution.csv");
    const clusterPlotData = await d3.json("Data/wordDistribution.json");

    for (const key in songsData) {
        songsFeaturesData[key]['name'] = songsData[key]['name'];
    }

    return {
        "songsFeaturesData" : songsFeaturesData, 
        "heatMapData" : heatMapData,
        "clusterPlotData": clusterPlotData
    };
}

const globalApplicationState = {
    spiderData: null,
    spiderChart: null,
    heatData: null,
    heatMap: null
};

loadData().then(loadedData => {
    globalApplicationState.spiderData = loadedData.songsFeaturesData;
    globalApplicationState.heatData = loadedData.heatMapData;
    globalApplicationState.clusterData = loadedData.clusterPlotData;

    let spiderChart = new spider(globalApplicationState);
    let heatMap = new heat(globalApplicationState);
    let clusterPlot = new cluster(globalApplicationState);

    globalApplicationState.spiderChart = spiderChart;
    globalApplicationState.heatMap = heatMap;
    globalApplicationState.clusterPlot = clusterPlot;
});