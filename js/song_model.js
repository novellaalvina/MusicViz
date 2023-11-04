class Songs{
   /**
   * Creates a Tree Object
   * Populates a single attribute that contains a list (array) of Node objects to be used by the other functions in this class
   * @param {json} data - json
   */
  constructor(data) {
    this.songs = []
    
    // make songFeature object for each song
    for (const key in data) {
        const json_obj = [data[key]]
        json_obj.forEach((item) => {
            let nodeID = key;
            let danceability = item.danceability;   
            let energy = item.energy;
            let speechiness = item.speechiness;
            let acousticness = item.acousticness;
            let valence = item.valence;
            // let tempo = item.tempo;

            const newSongFeatures = new songFeatures(nodeID, danceability, energy, speechiness, acousticness, valence, tempo)
            this.songs.push(newSongFeatures)
        })
    }
    // for (const key in data){
    //     const modifyFeature = (arr, targetId, newFeature) => {
    //         const theSong = arr.find(item => item.id === targetId);
    //         if (theSong) {
    //             theSong.name = newFeature;
    //         }
    //     };
    //     modifyFeature(this.songs, key, data[key]['name']);
    // }
  }
}