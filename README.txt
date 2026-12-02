AVTOCAR ANDIJON - SERVERGA QO'YISH YO'RIQNOMASI (Netlify'siz)

1-VARIANT: VERCEL (eng oson, bepul) - TAVSIYA ETILADI
1. github.com ga kirib yangi repo oching: avtocar-andijon
2. Shu papkadagi hamma faylni (index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, vercel.json) yuklang
3. vercel.com -> Add New -> Project -> GitHub repo ni tanlang -> Deploy
4. Tayyor! Sizga https://avtocar-andijon.vercel.app kabi link beradi
5. O'z domeningiz bo'lsa: Vercel -> Settings -> Domains -> domen qo'shing

2-VARIANT: CLOUDFLARE PAGES (bepul, juda tez)
1. dash.cloudflare.com -> Pages -> Create Application -> Upload assets
2. Shu papkani zip qilib yuklang -> Deploy
3. Domenni Cloudflare'ga ulasangiz avtomatik HTTPS bo'ladi

3-VARIANT: ODDIY HOSTING (UZINFOCOM / beget / hostinger)
1. Hosting paneliga kiring -> File Manager -> public_html
2. Shu papkadagi hamma faylni yuklang
3. Domeningizni oching - sayt ishlaydi

ILOVA QILISH (PWA - Play Market'siz):
- Sayt ochilganda telefonda "Ilovani o'rnatish / Add to Home Screen" chiqadi
- Android Chrome: menyu (3 nuqta) -> "Ilovani o'rnatish"
- iPhone Safari: Share -> "Home Screen'ga qo'shish"
- Endi sayt ilova kabi alohida icon bilan ochiladi, offline ham asosiy sahifa ochiladi

MUHIM ESLATMALAR:
- Fayllardagi https://.../mashina.jpg kabi placeholder rasmlarni haqiqiy rasm linklariga almashtiring
- Admin panel ma'lumotlari hozir brauzer localStorage'da saqlanadi. 2 ta telefonda bir xil ko'rinmaydi. Keyinroq backend (Supabase/Firebase) ulasak, hamma joyda bir xil bo'ladi.
- Valyuta kursi CBU ochiq API'dan olinadi - internet bo'lishi kerak.
