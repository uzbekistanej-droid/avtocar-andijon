// Vercel Serverless Function: /api/telegram-webhook
// Vercel -> Settings -> Environment Variables da qo'y:
// SUPABASE_URL=https://qmbtstklwizfsoppqkgj.supabase.co
// SUPABASE_KEY=sb_publishable_-80GNIfsrQsTDjzfoxv99g_mYgEc3dY  (yoki service_role — faqat serverda!)
// BOT_TOKEN=bot tokening
// ADMIN_CHAT_ID=7876863247
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(200).send('ok');
  try{
    const body=req.body||{};
    const msg=body.message||body.edited_message||{};
    const text=(msg.text||'').trim();
    const chatId=String(msg.chat?.id||'');
    if(String(process.env.ADMIN_CHAT_ID)!==chatId) return res.status(200).send('not admin');
    // Format: "5: Salom, Cobalt 135 mln"  yoki  "/reply 5 Salom..."
    let m=text.match(/^\/?(?:reply\s+)?(\d+)\s*[:\-–]\s*([\s\S]+)$/);
    if(!m) {
      await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent('Javob formati:\n5: Salom, Cobalt 135 mln')}`);
      return res.status(200).send('help');
    }
    const no=parseInt(m[1],10), reply=m[2].trim();
    const url=process.env.SUPABASE_URL+'/rest/v1/messages?client_no=eq.'+no;
    const r=await fetch(url,{method:'PATCH',headers:{apikey:process.env.SUPABASE_KEY,Authorization:'Bearer '+process.env.SUPABASE_KEY,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({reply})});
    const ok=r.ok;
    await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(ok?`✅ ${no}-MIJOZga javob yuborildi:\n${reply}`:`❌ ${no}-MIJOZ topilmadi. Avval mijoz ariza yuborgan bo'lishi kerak.`)}`);
    return res.status(200).send('ok');
  }catch(e){ return res.status(200).send('err'); }
}
