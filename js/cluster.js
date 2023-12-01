class cluster {
    constructor(globalApplicationState) {
        this.globalApplicationState = globalApplicationState;
        this.clusterData = globalApplicationState.clusterData;
        d3.select('#cluster')
          .on('click', (event) => this.setup(event));
    }

    setup(event) {
        console.log('Plotting heat map...');

        let visContainer = d3.select('.visualization');

        visContainer.html('');

        visContainer
            .append('svg')
            .attr('id', 'clusterMap');

        this.plotCluster();
    }

    plotCluster() {
        const margin = { top: 0, right: 0, bottom: 0, left: 0 };
        const width = 1600 - margin.left - margin.right;
        const height = 1200 - margin.top - margin.bottom;

        this.clusterPlotdata = []
        for (let [key, value] of Object.entries(this.clusterData)) {
            for (let [keyword, value2] of Object.entries(value)) {
                let dict = {};
                dict["decade"] = Number(key);
                dict["word"] = keyword;
                dict["count"] = value2[0];
                dict["radius"] = value2[1];
                dict["group"] = (Number(key) - 1940)/10;
                this.clusterPlotdata.push(dict);
            }
        }
        console.log(this.clusterPlotdata);

        let visContainer = d3.select("#clusterMap");
        visContainer.attr("width", width)
                    .attr("height", height)
                    .append('rect')
                    // .attr('class', 'rect')
                    .attr('width', '100%')
                    .attr('height', '100%')
                    .attr('fill', '#15150d');
                     //#36454F
                    // .append("g")
                    // .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

        const xScale = d3.scaleOrdinal()
                    .domain([1, 2, 3, 4, 5, 6, 7])
                    .range([margin.left + width/7 * 1, margin.left + width/7 * 2, margin.left + width/7 * 3, margin.left + width/7 * 4, margin.left + width/7 * 5, margin.left + width/7 * 6, margin.left + width/7 * 7])
                        

        const color = d3.scaleOrdinal()
                        .domain([1, 2, 3, 4, 5, 6, 7])
                        .range(d3.schemeCategory10);

        const ticks = xScale.domain();

// Draw tick marks
        visContainer.selectAll('line')
        .data(ticks)
        .enter()
        .append('line')
        .attr('x1', d => xScale(d))
        .attr('x2', d => xScale(d))
        .attr('y1', 10)
        .attr('y2', height)
        .attr('stroke', '#A9A9A9');

        // Draw axis labels
        visContainer.selectAll('text')
        .data(ticks)
        .enter()
        .append('text')
        .text(d => 1940 + d * 10 + 's')
        .attr('x', d => xScale(d) - width/14)
        .attr('y', 50)
        .attr('text-anchor', 'middle')
        .attr('fill', "#A9A9A9");

        var Tooltip = d3.select("#clusterMap")
                        .append("div")
                        .style("opacity", 0)
                        .attr("class", "tooltip")
                        .style("background-color", "black")
                        .style("border", "solid")
                        // .style("border-color", "#A9A9A9")
                        .style("border-width", "1px")
                        .style("border-radius", "5px")
                        .style("padding", "2px");

        var mouseover = function(event, d) {
            Tooltip
              .style("opacity", 1)
          }
          var mousemove = function(event, d) {
            Tooltip
              .html('<u>' + d.word + '</u>' + "<br>" + d.count + " inhabitants")
              .style("left", (event.x/2+20) + "px")
              .style("top", (event.y/2-30) + "px")
          }
          var mouseleave = function(event, d) {
            Tooltip
              .style("opacity", 0)
          }

                    const node = visContainer.append("g")
                                            .selectAll("circle")
                                            .data(this.clusterPlotdata)
                                            .join("circle")
                                            .attr("class", "node")
                                            .attr("r", d => d.radius)
                                            .attr("cx", width / 2 + width/7)
                                            .attr("cy", height / 2)
                                            .style("fill", d => color(d.group))
                                            .style("fill-opacity", 0.8)
                                            .on("mouseover", mouseover) // What to do when hovered
                                            .on("mousemove", mousemove)
                                            .on("mouseleave", mouseleave)
                                            .attr("stroke", "white")
                                            .style("stroke-width", 0)
                                            .call(d3.drag() // call specific function when circle is dragged
                                            .on("start", dragstarted)
                                            .on("drag", dragged)
                                            .on("end", dragended));

                           var simulation = d3.forceSimulation()
                           .force("x", d3.forceX().strength(0.7).x(d => xScale(d.group)))
                           .force("y", d3.forceY().strength(0.05).y( height/2 ))
                           .force("center", d3.forceCenter().x(width / 2 + width/14).y(height / 2)) // Attraction to the center of the svg area
                           .force("charge", d3.forceManyBody().strength(7.0)) // Nodes are attracted one each other of value is > 0
                           .force("collide", d3.forceCollide().strength(0.2).radius(25).iterations(1)) // Force that avoids circle overlapping
                       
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

