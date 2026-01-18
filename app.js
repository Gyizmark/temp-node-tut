const _ = require('lodash')
const items =  [1, [2,[5,[6,[10]]]]]
const newItems = _.flatten(items)
console.log(newItems);