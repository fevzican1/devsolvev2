# 🚀 SSH + TMUX Manifest Deploy — 20M /k/ Corpus

Bu belge, `devsolvev2` sitesinin 20 milyon programmatic `/k/` sayfasının tamamının Google'ın dizine ekleyebileceği (indexable) şekilde sunucuya nasıl dağıtılacağını açıklar. Akış **tmux** üzerinden çalışır ve `manifest TRUE` döndüğünde **deploy** kapısı açılır.

---

## 1. Genel Akış (Özet)

| Adım | Açıklama |
|------|----------|
| 1 | Sunucuya SSH ile bağlanılır |
| 2 | Ortam değişkenleri yüklenir (`.env.server`) |
| 3 | `npm ci` ile bağımlılıklar kurulur |
| 4 | `MANIFEST_SHARDS=4 npm run manifest:tmux` çalıştırılır |
| 5 | tmux pencerelerinde 20M sayfa shard başına audit edilir (identity + document) |
| 6 | `indexable_manifest.bin` ve `quarantineSeeds.ts` yazılır |
| 7 | `verify-manifest-consistency.mjs` ile Stage-2 tutarlılık denetlenir |
| 8 | Sitemap parçalanır ve önceliklendirilir (50.000 URL/parça) |
| 9 | Manifest `TRUE` ise `npm run build` çalıştırılır |
| 10 | Cloudflare Pages'e deploy edilir |

---

## 2. Sunucu Gereksinimleri

Sunucuya SSH ile bağlanmadan önce aşağıdakilerin kurulu olduğundan emin olun:

```bash
# tmux (zorunlu — manifest akışı tmux pencerelerinde çalışır)
sudo apt update && sudo apt install -y tmux

# Node.js 18+ ve npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Git (depo klonlaması için)
sudo apt install -y git
```

Depoyu sunucuda klonlayın:

```bash
git clone https://github.com/fevzican1/devsolvev2.git /var/www/devsolvev2
cd /var/www/devsolvev2
```

---

## 3. Ortam Değişkenleri (`.env.server`)

Sunucuda `.env.server` dosyasını oluşturun:

```bash
# Manifest / 20M corpus ayarları
MANIFEST_SHARDS=4
OFFLINE_AUDIT_MOD_MODE=all
MANIFEST_TIMEOUT_MS=3600000

# Site URL (sitemap ve canonical için)
SITE_URL=https://devsolvev2.com
URL=https://devsolvev2.com

# Cloudflare Pages otomatik deploy (isteğe bağlı)
CLOUDFLARE_DEPLOY_HOOK_URL=https://api.cloudflare.com/client/v4/pages/.../deployments

# Node.js
NODE_ENV=production
```

Her komuttan önce yükleyin:

```bash
source .env.server
```

---

## 4. SSH ile Bağlanıp Manifest'ı Başlatma

### Yöntem A: Tek komutla doğrudan başlat (yerel makineden)

```bash
ssh -p 22 root@sunucunuz.com "cd /var/www/devsolvev2 && export MANIFEST_SHARDS=4 OFFLINE_AUDIT_MOD_MODE=all MANIFEST_TIMEOUT_MS=3600000 SITE_URL=https://devsolvev2.com NODE_ENV=production && npm ci && npm run manifest:tmux"
```

### Yöntem B: Adım adım (önerilen)

```bash
# 1. Sunucuya bağlanın
ssh -p 22 root@sunucunuz.com

# 2. Dizine girin
cd /var/www/devsolvev2

# 3. Ortam değişkenlerini yükleyin
source .env.server

# 4. Bağımlılıkları kurun
npm ci

# 5. Manifest akışını başlatın (4 shard, streaming mode)
MANIFEST_SHARDS=4 npm run manifest:tmux
```

---

## 5. tmux ile Canlı İzleme

Manifest akışı tmux pencerelerinde çalışır. Her shard kendi pane'inda (`streaming mod`) çalışır.

```bash
# Aktif tmux oturumlarını listele
tmux ls

# Manifest oturumuna girin (oturum ID'sini tmux ls'den alın)
tmux attach -t devsolve-manifest-<oturum-id>
```

Çıkmak için: `Ctrl+B`, sonra `D` (detach).

---

## 6. Manifest TRUE → Deploy

Manifest akışı tamamlandığında şu ekranı görürsünüz:

```
╔═══════════════════════════════════════════════════════════════════════╗
║  MANIFEST TRUE — DEPLOY HAZIR                                        ║
╠═══════════════════════════════════════════════════════════════════════╣
║  Tüm 20M /k/ sayfası Google/Bing sözleşmesine uygun (indexable).   ║
║  Sitemap parçalanmış ve önceliklendirilmiş (ramp 5 / 20M).          ║
║  `npm run build` başarılı — Cloudflare Pages'e manuel deploy edin.  ║
╚═══════════════════════════════════════════════════════════════════════╝
```

### Build ve Deploy

```bash
# Sunucu üzerinde
source .env.server
npm run build
```

`postbuild` kalite kapıları (AI agentler, sitemap üretimi, manifest tutarlılık) çalışır. Build başarılıysa:

**Cloudflare Pages manuel deploy:**
- Cloudflare Pages dashboard'da projeyi seçin ve "Deploy site" tıklayın.

**Otomatik deploy hook (isteğe bağlı):**

```bash
curl -X POST -F "build=@package.json" "$CLOUDFLARE_DEPLOY_HOOK_URL"
```

---

## 7. Kalite Sözleşmesi (Manifest için Zorunlu)

Manifest TRUE dönebilmeleri için şu tüm kriterlerin karşılanması gerekir:

- [ ] 20M `/k/` sayfa: benzersiz, özgün içerik (template kopya yok, zayıf içerik yok, kopya içerik yok)
- [ ] Semantik benzerlik (Jaccard 5-gram): ≤ 0.04
- [ ] Anahtar kelime yoğunluğu: ≤ 2.5%
- [ ] Min kelime sayısı: ≥ 1700
- [ ] Başlık: 30–66 karakter, Meta: 150–160 karakter, H1 == Title
- [ ] İç link: ≥ 14, JSON-LD: ≥ 3 bloğu, JSON-LD == HTML eşleşmesi
- [ ] Canonical var, noindex yok
- [ ] E-E-A-T (author, publisher, dates, byline, disclosure)
- [ ] Sitemap parçalanmış (50.000 URL/parça) + önceliklendirilmiş
- [ ] Streaming mode aktif (tmux pane başına shard)
- [ ] Site otoritesi: iç link + backlink dağılımı 20M sayfaya yayılmış

---

## 8. Komutlar (Hızlı Referans)

| Komut | Açıklama |
|-------|----------|
| `npm run ssh:manifest-deploy -- --user=root --host=sunucu.com --port=22 --remote-dir=/var/www/devsolvev2` | SSH deploy komutlarını üretir |
| `MANIFEST_SHARDS=4 npm run manifest:tmux` | Manifest akışını başlatır (sunucu üzerinde) |
| `npm run audit:manifest` | Stage-2 manifest tutarlılık denetimi |
| `npm run audit:20m` | 20M offline audit (koordinator mod) |
| `npm run build` | Next.js build + postbuild kalite kapıları |
| `tmux ls` | Aktif tmux oturumlarını listeler |
| `tmux attach -t <oturum>` | tmux oturumuna girer |

---

## 9. Sorun Giderme

| Sorun | Çözüm |
|-------|-------|
| `tmux kurulu değil` | Sunucuya `sudo apt install tmux` ile kurun |
| `manifest FALSE` | `out/reports/offline-20m-audit.json` raporunu inceleyin, hataları düzeltip tekrar çalıştırın |
| `karantina var` | `functions/_lib/quarantineSeeds.ts` dosyasındaki karantinalı URL'leri düzeltin |
| `build başarısız` | `npm run build` çıktısındaki postbuild hatalarını düzeltin |
| `deploy hook başarısız` | `CLOUDFLARE_DEPLOY_HOOK_URL` değerini kontrol edin |

---

## 10. Notlar

- Manifest akışı **sadece tmux** ile çalışır. Windows yerel ortamında tmux yoksa bu script hata verir — sunucu (Linux) üzerinde çalıştırılmalıdır.
- `manifest TRUE` döndüğünde **sadece** build yapılır; Cloudflare Pages deploy'ı `CLOUDFLARE_DEPLOY_HOOK_URL` ile otomatik veya dashboard üzerinden manuel tetiklenir.
- 20M sayfanın tamamı indexable olarak işaretlenir ve `quarantineSeeds.ts` boş kalır (karantina yok).