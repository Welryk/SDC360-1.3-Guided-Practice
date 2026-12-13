var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  var places = [
    { name: 'Niagara Falls', rating: 5 },
    { name: 'Grand Canyon', rating: 6 },
    { name: 'Antarctica', rating: 8 },
    { name: 'Northern Lights - Fairbanks, Alaska', rating: 10 },
    { name: 'Stonehenge', rating: 8 }
  ];

  // create a name
  var myname = "Richard Southwell";

  res.render('index', {
    title: 'Favorite Places',
    places: places,
    myname: myname
  });
});

module.exports = router;