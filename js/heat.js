class heat {

    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        this.heatData = globalApplicationState.heatData;
        console.log(this.heatData);
        d3.select('#heat')
          .on('click', (event) => this.setup(event));
    
    }

    setup(event) {
        console.log('Plotting heat map...');

        let visContainer = d3.select('.visualization');

        visContainer.html('');

        visContainer
            .append('svg')
            .attr('id', 'heatMap');

        let heatMap = d3.select('#heatMap');

        let centerX = parseInt(heatMap.style('width'))/2;
        this.centerX = centerX;
        let centerY = parseInt(heatMap.style('height'))/2;
        this.centerY = centerY;

        this.smaller = (centerX > centerY) ? centerY : centerX;
        
        this.plotHeat();
    }

    plotHeat() {
        console.log("Plotting heat axes...");

        let heatMap = d3.select('#heatMap');

        // Labels of row and columns
        var myGroups = ["1950-1960", "1960-1970", "1970-1980", "1980-1990", "1990-2000", "2000-2010", "2010-2020"]
        var myVars = ["blues", "country", "hip hop", "jazz", "pop", "reggae", "rock"]

        // Build X scales and axis:
        const x = d3.scaleBand()
                    .range([0, this.smaller])
                    .domain(myGroups)
                    .padding(0.01);
                
        heatMap.append("g")
               .attr("transform", `translate(${this.centerX - this.smaller / 2}, ${this.centerY + this.smaller / 2})`)
               .call(d3.axisBottom(x));

        // Build X scales and axis:
        const y = d3.scaleBand()
                    .range([this.smaller, 0])
                    .domain(myVars)
                    .padding(0.01);

        heatMap.append("g")
               .attr("transform", `translate(${this.centerX - this.smaller / 2}, ${this.centerY - this.smaller / 2})`)
               .call(d3.axisLeft(y));

        // Build color scale
        const myColor = d3.scaleLinear()
                        .range(["white", "#fa3a05"])
                        .domain([0,1200])

        //Read the data
        heatMap.selectAll()
            .data(this.heatData, function(d) {return d.group+':'+d.variable;})
            .join("rect")
            .attr("x", (d) => this.centerX - this.smaller / 2 + x(d.group))
            .attr("y", (d) => this.centerY - this.smaller / 2 + y(d.variable))
            .attr("width", x.bandwidth() )
            .attr("height", y.bandwidth() )
            .style("fill", (d) => myColor(d.value))
    }
};