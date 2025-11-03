const http = require('http');

//Req: what the client is requesting
//Res: what we send back to the client
const server = http.createServer((req, res) => {
    if (req.url === '/')
    {
        res.end('Welcome to our home page')
        return
    }
    if (req.url === '/about')
    {
        res.end('Here is our short history')
        return
    }
    res.end(
        `<h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">back home</a>`
    )
})


server.listen(5000)