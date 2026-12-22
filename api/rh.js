module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 const {RH_SENHA,RH_URL,RH_TOKEN}=process.env
 const fail=(status,erro)=>res.status(status).json({erro})
 if(!RH_SENHA||!RH_URL||!RH_TOKEN)return fail(503,'Configure as variáveis da Vercel.')
 if(req.method!=='POST'||req.headers.authorization!=='Bearer '+RH_SENHA)return fail(401,'Senha inválida.')
 try{
 const response=await fetch(RH_URL,{method:'POST',body:JSON.stringify({...req.body,token:RH_TOKEN}),headers:{'Content-Type':'text/plain'}})
 res.json(await response.json())
 }catch{fail(502,'Sem confirmação do Google. Consulte a base antes de repetir o envio.')}
}
