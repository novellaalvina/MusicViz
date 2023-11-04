class cluster {

    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        d3.select('#cluster')
          .on('click', this.plotCluster);
    }

    plotCluster() {
        console.log('Plotting clusters...');
    }
};