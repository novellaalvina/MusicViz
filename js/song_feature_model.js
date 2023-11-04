/** Class representing a Node in a tree. */
class songFeatures {
  /**
   * Creates a songFeatures Object
   * Populates a single attribute that contains a list (array) of songFeatures objects to be used by the other functions in this class
   * @param {nodeID, , danceability, energy, speechiness, acousticness, valence, tempo} - from song features
   */
    constructor(nodeID, danceability, energy, speechiness, acousticness, valence, tempo) {

        /** String of song ID */
        this.id = nodeID;
        /** song properties */
        // this.name = ""
        this.danceability = danceability;   
        this.energy = energy;
        this.speechiness = speechiness;
        this.acousticness = acousticness;
        this.valence = valence;
        // this.tempo = tempo;
    }
}