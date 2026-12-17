# Sizar Trading Bot — Live Market Dashboard

মোবাইল-ফ্রেন্ডলি Next.js ওয়েব ড্যাশবোর্ড। Binance-এর public market-data endpoint থেকে BTC, ETH, SOL, BNB, XRP-এর spot market price ও 24h statistics আনে। প্রায় প্রতি ১০ সেকেন্ডে আপডেট হয়।

## চালানোর নিয়ম
1. Node.js 22.13.0 বা নতুন সংস্করণ ইনস্টল করুন।
2. টার্মিনালে এই ফোল্ডারে যান।
3. `npm install`
4. `npm run dev`
5. ব্রাউজারে `http://localhost:3000` খুলুন।

## লাইভ ডেটা ও সীমাবদ্ধতা
- API route: `/api/market`
- উৎস: Binance public market-data endpoint `data-api.binance.vision`
- API key লাগে না; শুধু public market data পড়া হয়।
- নেটওয়ার্ক, API availability বা ভৌগোলিক সীমাবদ্ধতার কারণে ডেটা না-ও আসতে পারে।
- এটি কোনো Buy/Sell signal দেয় না, কোনো অর্ডার দেয় না, এবং লাভের নিশ্চয়তা দেয় না।
- ফোনে স্থায়ীভাবে ব্যবহার করতে হলে Next.js hosting-এ deploy করে HTTPS URL তৈরি করতে হবে। ZIP ডাউনলোড করলেই ওয়েবসাইট অনলাইনে প্রকাশিত হয় না।
