class cluster {
    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        this.clusterData = globalApplicationState.clusterData;
        d3.select('#cluster')
          .on('click', (event) => this.setup(event));
    }
    setup(event) {
        const margin = { top: 0, right: 0, bottom: 0, left: 150 };
        const width = 2500 - margin.left - margin.right;
        const height = 1800 - margin.top - margin.bottom;

        this.clusterPlotdata = []
        for (let [key, value] of Object.entries(this.clusterData)) {
            for (let [keyword, value2] of Object.entries(value)) {
                let dict = {};
                dict["decade"] = Number(key);
                dict["word"] = keyword;
                dict["count"] = value2[0];
                dict["radius"] = value2[1];
                dict["group"] = (Number(key) - 1950)/10;
                this.clusterPlotdata.push(dict);
            }
        }
        console.log(this.clusterPlotdata);

        const xScale = d3.scaleOrdinal()
                    .domain([0, 1, 2, 3, 4, 5, 6])
                    .range([margin.left + width/7 * 1, margin.left + width/7 * 2, margin.left + width/7 * 3, margin.left + width/7 * 4, margin.left + width/7 * 5, margin.left + width/7 * 6, margin.left + width/7 * 7])
                        
        const visContainer = d3.select(".visualization")
                               .append("svg")
                               .attr("width", width)
                               .attr("height", height)
                               .append("g")
                               .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

        const color = d3.scaleOrdinal()
                        .domain([0, 1, 2, 3, 4, 5, 6])
                        .range(d3.schemeCategory10);

        const ticks = xScale.domain();

// Draw tick marks
        visContainer.selectAll('line')
        .data(ticks)
        .enter()
        .append('line')
        .attr('x1', d => xScale(d) - width/7)
        .attr('x2', d => xScale(d) - width/7)
        .attr('y1', 10)
        .attr('y2', height)
        .attr('stroke', 'black');

        // Draw axis labels
        visContainer.selectAll('text')
        .data(ticks)
        .enter()
        .append('text')
        .text(d => d)
        .attr('x', d => xScale(d) - width/14 - width/7)
        .attr('y', 50)
        .attr('text-anchor', 'middle');

                    const node = visContainer.append("g")
                    .selectAll("circle")
                    .data(this.clusterPlotdata)
                    .join("circle")
                      .attr("r", d => d.radius)
                      .attr("cx", width / 2)
                      .attr("cy", height / 2)
                      .style("fill", d => color(d.group))
                      .style("fill-opacity", 0.8)
                      .attr("stroke", "black")
                      .style("stroke-width", 4)
                      .call(d3.drag() // call specific function when circle is dragged
                           .on("start", dragstarted)
                           .on("drag", dragged)
                           .on("end", dragended));

                           var simulation = d3.forceSimulation()
                           .force("x", d3.forceX().strength(0.7).x(d => xScale(d.group)))
                           .force("y", d3.forceY().strength(0.05).y( height/2 ))
                           .force("center", d3.forceCenter().x(width / 2).y(height / 2)) // Attraction to the center of the svg area
                           .force("charge", d3.forceManyBody().strength(1.5)) // Nodes are attracted one each other of value is > 0
                           .force("collide", d3.forceCollide().strength(.2).radius(30).iterations(1)) // Force that avoids circle overlapping
                       
                       // Apply these forces to the nodes and update their positions.
                       // Once the force algorithm is happy with positions ('alpha' value is low enough), simulations will stop.
                       simulation
                           .nodes(this.clusterPlotdata)
                           .on("tick", function(d){
                             node
                                 .attr("cx", d => d.x)
                                 .attr("cy", d => d.y)
                           });
                       
                       // What happens when a circle is dragged?
                       function dragstarted(event, d) {
                         if (!event.active) simulation.alphaTarget(.03).restart();
                         d.fx = d.x;
                         d.fy = d.y;
                       }
                       function dragged(event, d) {
                         d.fx = event.x;
                         d.fy = event.y;
                       }
                       function dragended(event, d) {
                         if (!event.active) simulation.alphaTarget(.03);
                         d.fx = null;
                         d.fy = null;
                       }
    }
}

