function errorHandler(err, req, res, next) {

    if (err.type === "entity.parse.failed"){
        return res.status(400).json({messege: "invalid for json"});

    }


    console.error(err); 
    res.status(500).json({messege: "server unalaa"});
}


module.exports = errorHandler;
