class spider {

    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        d3.select('#spider')
          .on('click', (event) => this.setup(event));
    }

    setup(event) {
        console.log('Plotting spider chart...');

        let visContainer = d3.select('.visualization');

        visContainer.html('');

        let dropContainer = visContainer
                                .append('div')
                                .attr('id', 'dropContainer');

        let dropdown = dropContainer
                            .append('select')
                            .on('change', (event) => {
                                this.plotSpider(event.target.value);
                            });
            
        dropdown
            .selectAll('option')
            .data(Object.keys(this.globalApplicationState.spiderData))
            .enter()
            .append('option')
            .text(d => this.globalApplicationState.spiderData[d]['name'])
            .attr('value', d => d);

        visContainer
            .append('svg')
            .attr('id', 'spiderChart')
            .append('g')
            .attr('id', 'grid');

        this.setupAxes();
        
        let initSong = dropdown.property('value');
        this.plotSpider(initSong);
    }

    setupAxes() {
        let data = [[0, 'danceability', 'middle'], [1,'energy', 'start'], [2, 'acousticness', 'start'], [3, 'speechiness', 'end'], [4, 'valence', 'end']];

        let spiderChart = d3.select('#spiderChart');

        let axes = 5;
        
        let centerX = parseInt(spiderChart.style('width'))/2;
        this.centerX = centerX;
        let centerY = parseInt(spiderChart.style('height'))/2;
        this.centerY = centerY;

        let radius = 0.50 * Math.min(centerX, centerY);
        this.radius = radius;

        let scale = d3.scaleLinear()
                      .domain([0, 1])
                      .range([0, radius]);
        this.scale=scale;

        let ticks = [0.2, 0.4, 0.6, 0.8, 1.0];

        let angles = d3.scaleLinear()
                       .domain([0, axes])
                       .range([(3/2) * Math.PI, (3/2) * Math.PI + 2 * Math.PI]);
        this.angles = angles;

        // function angleToCoordinate(d) {
        //     console.log(d)
        //     let x = Math.cos(angles(d[0])) * scale(d[1]);
        //     let y = Math.sin(angles(d[0])) * scale(d[1]);
        //     return [centerX + x, centerY]
        // }

        // this.angleToCoordinate = angleToCoordinate;

        let line = d3.line()
                    .x(d => this.centerX + Math.cos(this.angles(d[0])) * this.scale(d[1]))
                    .y(d => this.centerY + Math.sin(this.angles(d[0])) * this.scale(d[1]));
        this.line = line;

        let group = d3.select('#grid');

        group
            .selectAll('circle')
            .data(ticks)
            .enter()
            .append('circle')
            .attr('cx', centerX)
            .attr('cy', centerY)
            .attr('fill', 'none')
            .attr('stroke', 'gray')
            .attr('stroke-width', 1)
            .attr('r', d => scale(d));

        group
            .selectAll('.ticklabel')
            .data(ticks)
            .enter()
            .append('text')
            .attr('class', 'ticklabel')
            .attr('x', centerX + 4)
            .attr('y', d => centerY - scale(d) + 20 -d)
            .text(d => d.toString());

        group
            .selectAll('line')
            .data(data)
            .enter()
            .append('line')
            .attr('stroke', 'gray')
            .attr('stroke-width', 1)
            .attr('x1', centerX)
            .attr('y1', centerY)
            .attr('x2', d => {
                return centerX + radius * Math.cos(angles(d[0]))
            })
            .attr('y2', d => {
                return centerY + radius * Math.sin(angles(d[0]))
            });

        group
            .selectAll('.axislabel')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'ticklabel')
            .attr('x', d => {
                return centerX + (radius + 15)* Math.cos(angles(d[0]))
            })
            .attr('y', d => {
                return centerY + (radius + 15) * Math.sin(angles(d[0]))
            })
            .attr('text-anchor', d => d[2])
            .text(d => d[1]);
    }

    plotSpider(song) {
        console.log('plotting song', this.globalApplicationState.spiderData[song].name, song)
        
        let songFeatures = this.globalApplicationState.spiderData[song]

        let data = [[0, songFeatures.danceability], [1, songFeatures.energy], [2, songFeatures.acousticness], [3, songFeatures.speechiness], [4, songFeatures.valence], [0, songFeatures.danceability]];

        d3.select('.dataplot').remove()

        let dataPlot = d3.select('#spiderChart')
                         .append('g')
                         .attr('class', 'dataplot');

        console.log(data);

        dataPlot
            .selectAll('path')
            .data([data])
            .enter()
            .append('path')
            .attr('d', this.line)
            .attr('stroke-width', 3)
            .attr('stroke', 'blue')
            .attr('fill', 'blue')
            .attr('stroke-opacity', 1)
            .attr('fill-opacity', 0.5)
            .attr('stroke-linejoin', 'round')
            .attr('stroke-linecap', 'round');
    }
};