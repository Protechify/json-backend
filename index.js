const jsonServer=require('json-server');
const server=jsonServer.create();
const router=jsonServer.router('./useData.json');
const middleWares=jsonServer.defaults();
server.use((req,res,next)=>{
    res.header('Access-control-Allow-Origin','*');
    res.header('Access-control-Allow-Methods','GET,POST,PUT,DELETE');
    res.header('Access-control-Allow-Headers','Content-Type');
    next();
});
server.use(middleWares);
server.use(router);
const PORT=process.env.port || 3001;
server.listen(PORT,()=>{
    console.log(`server running on ${PORT}`)
})