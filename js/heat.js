class heat {

    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        d3.select('#heat')
          .on('click', this.plotHeat);
    }

    plotHeat() {
        console.log('Plotting heat map...');
    }
};