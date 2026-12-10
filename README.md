# MEKAS Otomasyon

React + Vite ile hazırlanmış tek sayfalık kurumsal site. KVKK metinleri `/kvkk/` adresinde ayrı görünür. Mevcut WordPress adresleri ilgili bölümlere yönlendirilir.

## Çalıştırma

```bash
npm install
npm run dev
```

Üretim çıktısı için `npm run build` komutunu çalıştırın. Çıktı `dist/` klasörüne yazılır.

## Teklif formu

Formspree panelinde yeni bir form oluşturup hedef e-postayı `info@mekasotomasyon.com` olarak ayarlayın ve doğrulayın. Form bağlantısındaki `/f/` sonrasındaki kimliği `.env.local` dosyasına yazın; e-posta adresi form kimliği değildir:

```env
VITE_FORMSPREE_ID=FORM_KIMLIGINIZ
```

Geliştirme sunucusunu yeniden başlatın veya `npm run build` komutunu tekrar çalıştırın. Form kimliği ayarlandığında teklif formu Formspree'ye doğrudan gönderilir ve ziyaretçiye sonuç mesajı gösterilir. Kimlik ayarlanmadığında e-posta taslağı açılır. `VITE_` ile başlayan değerler tarayıcıya dahil edilir; buraya gizli API anahtarı koymayın.

Canlı yayına alırken aynı `VITE_FORMSPREE_ID` değerini barındırma platformunun ortam değişkenlerine ekleyip yeniden derleyin. Bir deneme talebi göndererek Formspree panelindeki kayıt ve hedef e-posta bildirimini doğrulayın.

## Yönlendirmeler

Vite geliştirme ve önizleme sunucusu eski adresleri yönlendirir. `vercel.json` Vercel, `public/_redirects` ise bu biçimi destekleyen statik barındırma platformları içindir. Farklı bir sunucuda `/about/`, `/services/`, `/contact/` ve `/elektrik-cozumleri/` adresleri için eşdeğer yönlendirmeler tanımlanmalıdır.
