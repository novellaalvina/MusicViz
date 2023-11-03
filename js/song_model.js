class Songs{
   /**
   * Creates a Tree Object
   * Populates a single attribute that contains a list (array) of Node objects to be used by the other functions in this class
   * @param {json} data - json
   * @param {songFeatures[]} - array of songFeatures objects
   */
  constructor(data) {
    this.songs = []
    
    // make songFeature object for each song
    for (const key in data) {
        const json_obj = [data[key]]
        json_obj.forEach((item) => {
            nodeID = key;
            danceability = item.danceability;   
            energy = item.energy;
            speechiness = item.speechiness;
            acousticness = item.acousticness;
            valence = item.valence;
            tempo = item.tempo;

            const newSongFeatures = songFeatures(nodeID, danceability, energy, speechiness, acousticness, valence, tempo)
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