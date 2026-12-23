exports.render = function(req, res) { 

 

    var meanDefinitions = [ 

        { 

            name: "MongoDB", 

            definition: "MongoDB is a NoSQL database that stores information in flexible documents instead of traditional tables." 

        }, 

        { 

            name: "Express", 

            definition: "Express is a web application framework for Node.js that helps developers build server-side applications and APIs." 

        }, 

        { 

            name: "Angular", 

            definition: "Angular is a front-end web development framework used to create dynamic and interactive single-page applications." 

        }, 

        { 

            name: "Node.js", 

            definition: "Node.js is a JavaScript runtime environment that allows developers to execute JavaScript code outside of a web browser." 

        } 

    ]; 

 

    res.render('index', { 

        name: 'Roberta Braham', 

        title: 'The MEAN Stack', 

        definitions: meanDefinitions 

    }); 

 

}; 