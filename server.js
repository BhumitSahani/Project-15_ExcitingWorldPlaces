import http from 'node:http'
import {getDataFromDB} from "./database/database.js"
import {sendJSONResponse} from "./utils/sendJSONResponse.js"
import {filterData} from "./utils/filterData.js"
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'


const PORT = 8000


const server = http.createServer(async (req,res) => {

    const destination = await getDataFromDB()

    const urlObj = new URL(req.url,`http://${req.headers.host}`)

    const queryObj = Object.fromEntries(urlObj.searchParams)

    if(req.method === 'GET' && urlObj.pathname === '/api'){
        let requiredData = getDataByQueryParams(destination,queryObj)

        sendJSONResponse(res,200,requiredData)
    }
    else if(req.url.startsWith('/api/continent') && req.method === 'GET'){
        const continent = req.url.split("/").pop()
        const requiredData = filterData(destination,"continent",continent)
        sendJSONResponse(res,200,requiredData)
    }
    else if(req.url.startsWith('/api/country') && req.method === 'GET'){
        const country = req.url.split('/').pop()
        const requiredData = filterData(destination, "country", country)
        sendJSONResponse(res,200,requiredData)
    }
    else{
        sendJSONResponse(res,400,{
            error: "not found", 
            message: "The requested route does not exist"})
    }
})

server.listen(PORT,() => console.log(`This is the proof of completion of port ${PORT}`))