# チーム・フリーダム（サニー＆ソレイユ）DeeVid 用プロンプト

兄のフリーダム・サニー（weekend_male）と妹のフリーダム・ソレイユ（weekend_female）を、DeeVid で一緒に描くためのプロンプト。
ソレイユだけの設定・ポーズは `marketing/world/soleil.md`。名前・肩書きの正は `lib/characters/data.ts`。

## 参照画像（Web の URL）

| キャラ | URL |
|---|---|
| サニー（兄） | https://veloava.app/characters/weekend_male.png |
| ソレイユ（妹） | https://veloava.app/characters/weekend_female.png |

- **先に `marketing/world/model-sheets.md` で2人の設定画（三面図）を作っておく**。場面の絵は、立ち絵2枚＋三面図2枚の4枚を参照画像に入れる（立ち絵だけだとディテールがずれる）
- DeeVid の参照画像（Reference / Omni Reference）に **2人とも** 入れる。1枚目＝サニー、2枚目＝ソレイユの順にそろえると、プロンプトの「image 1 / image 2」と対応する
- URL を直接貼れない画面なら、一度ブラウザで開いて保存してからアップロードする
- 動画（Image to Video）にするときは、下の「静止画」で作った1枚を始まりの画像にして、「動画」のプロンプトで動きだけを書く

## 2人の見た目（毎回プロンプトの先頭に貼る）

立ち絵から書き起こした固定文。毎回同じ文を使うと絵がそろう。

```
Two chibi armored mecha cyclists, strictly about 2.5 heads tall (the helmet is as big as the whole body, short stubby limbs, small childlike bodies), brother and sister, anime game-art style, clean thick line art, cel shading with glossy metal highlights. Keep both designs faithful to the reference images: image 1 is the brother, image 2 is the sister.
Brother (image 1): dusty pink vented road helmet with a silver-grey sun-visor band (small orange outline sun icon with a tiny smiling face, not filled) and a wide pink cap brim; glowing magenta visor covering his whole face with a grey mouth guard; bulky pink and grey robotic armor with black joints and a white sun emblem on the chest; dark grey mechanical fingers; a square pink satchel with an orange clasp on his hip; a pink road bike with a BOXY pink handlebar basket (white sun emblem on the front, not a wire basket) holding a white-and-blue water bottle. Stocky build, gritty weathered metal texture. No hair visible.
Sister (image 2): bright pink vented road helmet with a white sun-visor band (small orange outline sun icon, not filled) and a pink brim; glowing pink visor covering her whole face, no visible eyes or mouth; one long pink ponytail with a pink ribbon at the base (not twin tails); slimmer pink and white robotic armor with black joints and a white sun emblem on the chest; pink frilly pleated skirt with white lace and a front bow; small pink pouch with an orange clasp on her right hip; white gloves; small four-pointed pink sparkles around her.
Both faces stay fully hidden by their visors. No text, no logos.
```

※ ソレイユの自転車の「SUNSHINE」の文字は崩れやすいので、上では「No text」で外している。入れたいときは `No text` を消して `her pink road bike has "SUNSHINE" on the down tube` を足す。

## 静止画

### ① 並んでピース（キービジュアル）
使い道: X の自己紹介ポスト、キャラ図鑑の告知

```
[2人の見た目]
Both stand side by side facing the viewer, each giving a cheerful peace sign, the sister leaning slightly toward her brother. Their pink road bikes lean together behind them. Sunny clear sky, soft lens flare from the sun at the top corner. Square 1:1.
```

### ② 晴れの日だけ走る兄妹（並走）
使い道: 週末の朝のポスト「今日は晴れ、走る日」

```
[2人の見た目]
Side view, the siblings ride side by side along a seaside road on a bright sunny morning, relaxed pedaling. The brother is in front with his water-bottle basket; the sister waves at him from behind, her ponytail fluttering. Bikes are deformed to match their chibi bodies: large wheels, short compact frames, simple drivetrain, no chain detail. Blue sky, calm sea, a few seagulls. Wide 16:9.
```

### ③ ライド後の店選びでもめる
使い道: 「ライド後なに食べる？」ネタ、週末のお疲れさまポスト

```
[2人の見た目]
In front of two shops on a sunny street, the brother points eagerly at a ramen shop while the sister points at a cafe with a big pancake sign, both turned toward each other in a comical standoff, small anger puff marks above their helmets. Their bikes are parked beside them. Signs show pictures only, no letters. Square 1:1.
```

### ④ 雨の日、窓の外を見てがっかり
使い道: 雨の日・梅雨のポスト

```
[2人の見た目]
Indoors by a window on a rainy day, the siblings sit side by side on the floor with their chins on their hands, visors showing droopy "- -" shaped glowing eyes. Their bikes stand on indoor stands behind them. Rain streaks on the glass, soft grey-blue light. Portrait 4:5.
```

### ⑤ 夕方、遠回りして帰る
使い道: 週末の締めくくりのポスト

```
[2人の見た目]
Back view, the siblings ride slowly side by side toward a big orange sunset over the sea, long shadows behind them, the sister's ponytail glowing in the backlight, the brother's water bottle catching the light. Warm orange and pink palette. Wide 16:9.
```

## 動画（Image to Video）

静止画の①〜⑤を始まりの画像にして使う。動画のプロンプトは **動きだけ** を短く書く（見た目は画像が持っている）。5秒前後を想定。

- **①から**: `The siblings sway gently and bounce their peace signs in rhythm, the sister's ponytail swings, pink sparkles twinkle. Slow push-in camera. Keep faces hidden by visors.`
- **②から**: `They pedal steadily along the seaside road, wheels spinning, the sister's ponytail and the sea breeze moving, seagulls gliding past. Camera tracks alongside at the same speed.`
- **③から**: `They turn back and forth between the two shops, arguing with exaggerated gestures, then both freeze and laugh. Static camera.`
- **④から**: `Rain keeps falling outside, they sigh at the same time and slump lower. Slow zoom out.`
- **⑤から**: `They ride slowly away into the sunset, getting smaller, the sun sinking slightly. Camera stays still.`

## うまくいかないとき

- **兄妹の見分けがつかない** → 兄に `no hair, front basket with a water bottle, bulkier body`、妹に `long ponytail, frilly skirt, slimmer body` を、それぞれの文の先頭に移す
- **妹がツインテールになる** → `one ponytail only, not twin tails` を妹の文の先頭に移す
- **顔が出てしまう** → `faces fully hidden by glowing visors` を最後にもう一度足す
- **自転車が崩れる** → `simple flat-color bicycle, no spokes detail` を足す。それでもだめなら自転車を後ろに止めた構図にする
- **動画で形が溶ける** → 動きを1つに絞る（「漕ぐ」だけ、「手を振る」だけ）。カメラは固定にする
- 文字・ロゴは入れない（Strava のロゴも入れない）
