# MEKAS Otomasyon

React + Vite ile hazırlanmış tek sayfalık kurumsal site. KVKK metinleri `/kvkk/` adresinde ayrı görünür. Mevcut WordPress adresleri ilgili bölümlere yönlendirilir.

## Çalıştırma

```bash
npm install
npm run dev
```

Üretim çıktısı için `npm run build` komutunu çalıştırın. Çıktı `dist/` klasörüne yazılır.

## Teklif formu

Sunucu uç noktası tanımlanmadığı için teklif formu, doldurulan bilgilerle ziyaretçinin e-posta uygulamasında bir taslak açar. Talep, ziyaretçi bu e-postayı gönderdiğinde MEKAS'a ulaşır. Formun doğrudan teslim etmesi istenirse bir form API'si veya sunucu uç noktası bağlanmalıdır.

## Yönlendirmeler

Vite geliştirme ve önizleme sunucusu eski adresleri yönlendirir. `vercel.json` Vercel, `public/_redirects` ise bu biçimi destekleyen statik barındırma platformları içindir. Farklı bir sunucuda `/about/`, `/services/`, `/contact/` ve `/elektrik-cozumleri/` adresleri için eşdeğer yönlendirmeler tanımlanmalıdır.
