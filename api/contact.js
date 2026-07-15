const nodemailer=require("nodemailer");
module.exports=async function(req,res){
if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
const {name,phone,email,business,projectType,budget,message,language}=req.body||{};
if(!name||!phone||!email||!projectType||!message)return res.status(400).json({error:"Missing fields"});
const user=process.env.SMTP_USER,pass=process.env.SMTP_PASS;
if(!user||!pass)return res.status(503).json({error:"SMTP not configured"});
const t=nodemailer.createTransport({service:"gmail",auth:{user,pass}});
await t.sendMail({from:`"NG Visuals Website" <${user}>`,to:"alexandar.ngoranov@gmail.com",replyTo:email,subject:`New request — ${projectType} — ${name}`,text:`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nBusiness: ${business||"-"}\nProject: ${projectType}\nBudget: ${budget||"-"}\n\n${message}`});
const fr=language==="fr";
await t.sendMail({from:`"NG Visuals" <${user}>`,to:email,subject:fr?"Votre demande a bien été reçue — NG Visuals":"Your request has been received — NG Visuals",text:fr?`Bonjour ${name},\n\nMerci pour votre demande. Elle a bien été reçue et sera examinée rapidement.\n\nProjet : ${projectType}\n\nAlexandar Goranov\nNG Visuals\n+32 468 19 35 17`:`Hello ${name},\n\nThank you for your request. It has been received and will be reviewed shortly.\n\nProject: ${projectType}\n\nAlexandar Goranov\nNG Visuals\n+32 468 19 35 17`});
res.status(200).json({ok:true})}