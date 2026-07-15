module.exports=async function(req,res){
if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
const {message,history=[],language="fr",pageContent=""}=req.body||{};
if(!message)return res.status(400).json({error:"Message required"});
const key=process.env.OPENAI_API_KEY,model=process.env.OPENAI_MODEL;
if(!key||!model)return res.status(503).json({error:"AI not configured"});
const instructions=`You are NG Visuals' professional virtual web advisor. Reply in ${language==="fr"?"French":"English"}.
Use only the supplied website content and conversation. Never invent prices, client names, policies, legal claims or capabilities.
Be welcoming, expressive, natural and precise. Recommend the right service, compare options and address concerns. If information is missing, say so clearly.
Website content:
${pageContent}`;
const input=[...history.slice(-10),{role:"user",content:message}];
const r=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({model,instructions,input})});
if(!r.ok)return res.status(502).json({error:"AI provider error"});
const d=await r.json();res.status(200).json({reply:d.output_text||"No response generated."})}