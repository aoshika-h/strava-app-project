# キャラ設定画（モデルシート）の作り方

場面の絵を作る前に、キャラごとに「設定画」をそろえる。設定画は、正面・横・後ろの見た目、ポーズ、表情、小物、衣装違いを1枚ずつにまとめたもの。
場面の絵は、元の立ち絵だけでなく設定画も参照画像に入れて作る。そうすると、ディテールがキャラごとにそろうようになる。

まずはチーム・フリーダムの2人（サニー・ソレイユ）から作る。ほかの10キャラも、同じ形で「ディテール表」と「固定文」を足していけば使える。
名前・肩書きの正は `lib/characters/data.ts`。ソレイユの人物設定は `marketing/world/soleil.md`。

---

## 1. なぜ必要か（2026-12-10 の試作で崩れたところ）

DeeVid で2人の並びを試作したところ、雰囲気は合っていたが、次のディテールがずれた。設定画を作るときも、ここを最初に確かめる。

| ずれたところ | 立ち絵（正） | 試作 |
|---|---|---|
| 頭身 | 約2.5頭身。頭（ヘルメット）が体と同じくらい大きい | 約4.5頭身で脚が長い |
| ソレイユの体つき | 子どもっぽいデフォルメ体型 | 大人びた体型、白い長いブーツ |
| サニーのカゴ | ピンクの**箱型**のカゴ（前に太陽マーク） | ワイヤーのカゴ |
| サンバイザーの太陽マーク | オレンジの**線画**の太陽（サニーは顔付き） | 赤く塗りつぶした太陽 |
| 絵柄 | サニーはざらっとした質感・くすんだピンク・暗い背景。ソレイユは線がきれいで明るいピンク | 2人とも明るいアニメ塗り |

→ 頭身・体型・小物の形・マークの描き方を、固定文と設定画で縛る。

---

## 2. ディテール表

### フリーダム・サニー（weekend_male、兄）
参照画像: https://veloava.app/characters/weekend_male.png（`public/characters/weekend_male.png`）

| 部位 | 特徴 |
|---|---|
| 頭身・体 | 約2.5頭身。ずんぐりしたがっしり体型。髪は見えない |
| ヘルメット | くすんだピンクの通気穴付きロードヘルメット。シルバーグレーのサンバイザーの帯に、オレンジの線画の太陽（小さな顔付き）。大きなピンクのつば |
| 顔 | マゼンタに光るバイザーが顔全体を覆う。口元はグレーのマウスガード。耳の位置に丸いグレーのパーツ |
| 体 | ピンクとグレーのメカアーマー、関節は黒。胸に白い丸い太陽マーク |
| 手 | 黒〜濃いグレーのメカの指。決めポーズはピースサイン |
| 腰 | ピンクの四角いサッチェル（オレンジの留め具） |
| 自転車 | くすんだピンクのロードバイク。ハンドルの前に**ピンクの箱型のカゴ**（前に白い太陽マーク）、中に白と青のボトル |
| 絵柄 | ざらっとした質感、汚し・使い込んだ金属の傷、暗い背景、スピード線 |

### フリーダム・ソレイユ（weekend_female、妹）
参照画像: https://veloava.app/characters/weekend_female.png（`public/characters/weekend_female.png`）
詳しくは `marketing/world/soleil.md` の「見た目」。要点だけ:

| 部位 | 特徴 |
|---|---|
| 頭身・体 | 約2.5頭身。小柄で子どもっぽいデフォルメ体型 |
| ヘルメット | 明るいピンクの通気穴付きヘルメット。白いサンバイザーの帯に、オレンジの線画の太陽。ピンクのつば |
| 顔 | ピンクに光るバイザーが顔全体を覆う。口元は黒と白のアーマー |
| 髪 | ピンクの長いポニーテール1本、根元にピンクのリボン（ツインテールではない） |
| 体 | ピンクと白のメカアーマー、関節は黒。胸に白い太陽マーク |
| 腰 | ピンクのフリル付きプリーツスカート（白いレース、前にリボン）。ピンクの小さなポーチ（オレンジの留め具） |
| 手 | 白いグローブ。決めポーズはピースサイン |
| 光 | ピンクの4本線の星のキラキラ |
| 自転車 | 明るいピンクのロードバイク、ダウンチューブに白で「SUNSHINE」 |
| 絵柄 | 線がきれいなアニメ塗り、黒い背景 |

---

## 3. 固定文（毎回プロンプトの先頭に貼る）

### サニー
```
Character: "Sunny", a chibi armored mecha cyclist boy. Strictly about 2.5 heads tall: the helmet is as big as the whole body, short stubby limbs, stocky build. Keep him identical to the reference image.
Dusty pink vented road cycling helmet with a silver-grey sun-visor band; on the band, a small ORANGE LINE-DRAWN sun icon with a tiny smiling face (outline only, not filled); a wide pink cap brim. A glowing magenta visor covers his whole face; grey mouth guard below it; round grey ear pods. No hair.
Dusty pink and grey robotic armor with black joints, a round white sun emblem on the chest. Dark grey mechanical fingers. A square pink satchel with an orange clasp on his hip.
Gritty textured rendering: worn metal, small scratches and weathering, slightly desaturated pink, dramatic lighting.
No text, no logos.
```

### ソレイユ
```
Character: "Soleil", a chibi armored mecha cyclist girl. Strictly about 2.5 heads tall: the helmet is as big as the whole body, small childlike chibi body (not mature, no long legs). Keep her identical to the reference image.
Bright pink vented road cycling helmet with a white sun-visor band; on the band, a small ORANGE LINE-DRAWN sun icon (outline only, not filled); a pink brim. A glowing pink visor covers her whole face; black and white mouth armor. ONE long pink ponytail with a pink ribbon at the base (never twin tails).
Pink and white robotic armor with black joints, a white sun emblem on the chest. White gloves. A pink frilly pleated skirt with white lace and a front bow. A small pink pouch with an orange clasp on her hip. Small four-pointed pink sparkles around her.
Clean anime game-art line work, cel shading with glossy highlights.
No text, no logos.
```

---

## 4. 設定画のプロンプト（キャラごとに6枚）

参照画像はそのキャラの立ち絵1枚だけを入れる（2人分を入れると混ざる）。
各プロンプトの `[固定文]` を、上のサニーかソレイユの固定文に置き換える。背景はどれも無地（設定画は見やすさが大事）。

### ① 三面図（正面・横・後ろ・斜め）
いちばん大事な1枚。後ろ姿（ポニーテールの付き方、背中のパーツ）を決める。
```
[固定文]
Character turnaround model sheet on a plain light grey background: the same character shown four times in a row at the same scale, standing in a neutral pose with arms slightly away from the body: front view, three-quarter view, side view, back view. Consistent proportions and details across all four. Flat even lighting, no shadows on the ground. Wide 16:9.
```

### ② ポーズ集
```
[固定文]
Character pose sheet on a plain light grey background: six full-body poses of the same character in a 3x2 grid, same scale: peace sign, waving hello, running, sitting on the ground hugging knees, jumping with joy, bowing politely. Consistent design in every pose. Wide 16:9.
```

### ③ 表情集（バイザーの光で表す）
顔はバイザーで見えないので、表情はバイザーに光る目の形と、体の動き・記号で出す。ここで「顔が出ない」ことも決めておく。
```
[固定文]
Expression sheet on a plain light grey background: six upper-body views of the same character in a 3x2 grid. The face always stays fully hidden by the visor; emotions are shown only by simple glowing shapes on the visor and by body language: happy "^ ^", surprised "O O", sad "- -" with a sweat drop, angry "> <" with a puff mark, sleepy "_ _" with "z" bubbles, love with heart shapes. Wide 16:9.
```

### ④ 小物・自転車の設定
サニーは箱型のカゴとボトル、ソレイユはポーチの中身（おやつ・スマホ・小さなカメラ）を入れる。
```
[固定文]
Prop design sheet on a plain light grey background, clean callout layout: the character's road bike from the side (full view), and close-ups of: the helmet with the sun-visor band, the hip bag, and [サニー: the boxy pink handlebar basket with a white sun emblem and a white-and-blue water bottle / ソレイユ: the open pouch showing a snack, a smartphone and a small camera]. Each item drawn separately with plenty of space. Wide 16:9.
```

### ⑤ 自転車に乗る（真横・斜め前）
乗る絵の形を決めておく。自転車は頭身に合わせて少しデフォルメする。
```
[固定文]
Riding reference sheet on a plain light grey background: the same character riding their pink road bike, shown twice: exact side view and front three-quarter view. The bike is slightly deformed to suit the chibi body (large wheels, compact frame) but keeps drop handlebars and a simple drivetrain. Hands on the handlebar hoods, feet on the pedals. Wide 16:9.
```

### ⑥ 衣装違い（季節）
アーマーと小物は同じまま、上に羽織るもの・持つものだけ変える（アーマーごと変えると別キャラになる）。
```
[固定文]
Outfit variation sheet on a plain light grey background: four full-body views of the same character in a row, same base armor and helmet in all four, only adding seasonal items on top: winter (knit scarf and earmuffs over the helmet), spring (holding a cherry blossom branch), summer (holding a shaved ice cup, small towel around the neck), autumn (holding a chestnut cake, a light rain jacket tied around the waist). Wide 16:9.
```

---

## 5. 作ったあと

1. **ディテール表と見比べる**。頭身・カゴやポーチの形・太陽マークの描き方・ポニーテール（1本）・顔が出ていないか。合わないものは捨てて作り直す（数枚作って良いものを選ぶ）
2. 合格した設定画は `marketing/world/sheets/` に `{キャラID}_{sex}_{番号}.png`（例: `weekend_male_01-turnaround.png`）で保存する。`public/` には置かない（サイトで公開する画像ではないため）
3. **場面の絵（`marketing/world/freedom-deevid.md`）を作るときは、立ち絵＋三面図を参照画像に入れる**。2人の場面なら、サニーの立ち絵・サニーの三面図・ソレイユの立ち絵・ソレイユの三面図の4枚
4. 試作で新しく決めたこと（後ろ姿・ポーチの中身など）は、この表かキャラの設定シートに【確定】として書き足す

## うまくいかないとき

- **頭身が伸びる** → 固定文の「Strictly about 2.5 heads tall」を最初の文に移し、`big head, short legs, super deformed` を足す
- **4体並べると1体ずつ違う** → 三面図を「front / back」の2体だけにして、残りは別に作る
- **太陽マークが赤い塗りつぶしになる** → `orange outline sun icon, not filled, not red` を足す
- **サニーの質感がつるつるになる** → `gritty, weathered, scratched metal, desaturated` を最後にも足す
- 文字・ロゴは入れない（Strava のロゴも入れない）
