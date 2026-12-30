import { TRAINS, find } from '../../client/src/data.js'

export const searchTrains = (req, res) => res.json(TRAINS.map(train => find(train.no, req.query.from, req.query.to)).filter(Boolean))
