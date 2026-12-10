# フリーダム・ソレイユ 設定シート・ポーズ画像プロンプト

サンデーライダー（女）。チーム・フリーダム、テーマカラーはピンク `#EC4899`。
名前・肩書き・セリフ・説明文の正は `lib/characters/data.ts`。ここではそれ以外の設定と、画像を作るためのプロンプトを置く。
【確定】は今の立ち絵（`public/characters/weekend_female.png`）や `data.ts` にあるもの、【案】は新しい提案。オーナーが決めたら【確定】に書き換える。

---

## 見た目【確定】（立ち絵から）

画像を作るたびに、この一覧の特徴がそろっているかを確かめる。

| 部位 | 特徴 |
|---|---|
| 頭 | ピンクの通気穴付きロードヘルメット。その上に白いサンバイザーの帯（正面に太陽マーク）とピンクのつば |
| 顔 | 顔全体を覆うピンクに光るバイザー。目は見えず、ピンクの光だけ。口元は黒と白のアーマー |
| 髪 | ピンクの長いポニーテール1本、根元にピンクのリボン。走ると後ろになびく（※ツインテールではない） |
| 体 | ピンクと白のメカアーマー、関節は黒。胸に白い太陽マーク |
| 腰 | ピンクのフリル付きプリーツスカート（白いレース、前にリボン）。右腰にピンクの小さなポーチ（オレンジの留め具） |
| 手 | 白いグローブ。決めポーズはピースサイン |
| 光 | ピンクのキラキラ（4本線の星）が周りに浮かぶ |
| 自転車 | ピンクのロードバイク。ダウンチューブに白で「SUNSHINE」、フレームの各所に太陽マーク。ピンクのバーテープ、細身の黒いタイヤ、ピンクのリム |

## 人物【案】

- **性格**: 明るくて人見知りしない。予定を立てるのが苦手で、「天気がいいから」でその日の行き先を決める。誰かが遅れても「じゃあカフェで待ってるね」と言える
- **口ぐせ**: 「寄り道しよっか」「今日のごほうび、なににする？」
- **弱点**: 坂。登りが見えると「あっちの道にしない？」と言い出す。方向音痴
- **好きなもの**: ライド後のスイーツ（いちばんはパンケーキ）、海沿いの道、桜並木、フォトスポット。写真を撮るために止まる回数がチームでいちばん多い
- **苦手なもの**: 雨、向かい風、朝早いスタート
- **相棒の自転車「SUNSHINE」**: 速さより乗り心地。ポーチにはおやつとスマホと小さなカメラ
- **ライドの1日**: 昼前にゆっくり出発 → 海沿いを走る → 気になったカフェに入る → 写真を撮る → 夕方、遠回りして帰る
- **経歴【確定】**: 友人に誘われたポタリングで自転車の魅力に目覚めた。ライド後のスイーツが何よりの楽しみ

## 関係【案】

- **兄のフリーダム・サニー**: どちらも晴れの日しか走らない兄妹。兄はご飯派、ソレイユはスイーツ派で、ライド後の店選びで毎回もめる
- **ほかのチーム**: 全員が集まるカフェの常連で、どのチームとも仲がいい。峠帰りのクライマーに「おつかれさま」とスイーツを差し出す役
- **ちょっと苦手**: タイムトライアリストのペース表。見せられると目が泳ぐ

## 季節【案】（X の季節ポスト用）

| 冬 | 春 | 夏 | 秋 |
|---|---|---|---|
| こたつから出られない。晴れた日だけ近所のカフェまで | 桜並木ライド。花びらを集めたがる | かき氷ライド。日焼け止めは3回塗り直す | 食欲の秋。栗のモンブラン巡り |

---

## ポーズ画像の作り方

### 共通のコツ
- **今の立ち絵を参照画像として毎回渡す**（`public/characters/weekend_female.png`）。文字だけでは別人になりやすい
- 下の「共通の指定」を毎回プロンプトの先頭に入れる。見た目の固定文を毎回同じにすると、絵がそろう
- **自転車は5枚中2枚だけ**。デフォルメの頭身で乗る絵は崩れやすいので、乗る絵は真横の1枚に絞り、もう1枚は立てかけるだけにする
- 文字・ロゴは入れない（自転車の「SUNSHINE」も、崩れるようなら外す指定を足す）。Strava のロゴも入れない
- 背景はシンプルに。投稿で使うときに切り抜きやすく、ページの暗い背景（`#0A0A0F`）にもなじむ

### 共通の指定（英語・毎回先頭に貼る）

```
Chibi-proportioned (about 2.5 heads tall) armored mecha girl, anime game-art style, clean thick line art, cel shading with glossy metal highlights. Keep her design faithful to the attached reference image.
Her fixed design: pink vented road cycling helmet with a white sun-visor band (small sun emblem on the front) and a pink brim; a glowing pink visor covering her whole face, no visible eyes or mouth; one long pink ponytail with a pink ribbon at the base (not twin tails); pink and white robotic armor with black joints and a white sun emblem on the chest; a pink frilly pleated skirt with white lace and a front bow; a small pink pouch with an orange clasp on her right hip; white gloves. Small four-pointed pink sparkles float around her.
No text, no logos.
```

### ① 得意の場面: 海沿いを走る（自転車あり・真横）
使い道: キャラ紹介、X の自己紹介ポスト

```
[共通の指定]
Side view, she rides a simplified toy-like pink road bike along a seaside road on a sunny morning, relaxed pedaling, her ponytail fluttering behind her, one hand off the bar giving a small wave. The bike is deformed to match her chibi body: large wheels, short compact frame, drop handlebars, pink bar tape, pink rims, minimal drivetrain detail, no chain detail. Bright blue sky, soft sea horizon, a few seagulls. Wide 16:9.
```

### ② ライド後のカフェ（自転車は後ろに立てかけ）
使い道: 週末の「お疲れさまポスト」、全員が集まるカフェの世界観

```
[共通の指定]
She sits at an outdoor cafe table, holding a fork over a tall stack of pancakes with strawberries and whipped cream, sparkles of joy around her head. Her pink road bike leans against a railing behind her, slightly out of focus. Warm afternoon light, terrace with potted plants. Square 1:1.
```

### ③ 坂を見つけてしまった（リアクション）
使い道: 「登りは苦手」ネタ、クライマーとの掛け合い

```
[共通の指定]
Standing next to the road, she spots a very steep hill ahead and recoils comically: one hand on her helmet, the other pointing to a flat side road, her visor showing big glowing pink "> <" shaped eyes. A sweat drop near her helmet. Simple light background with a stylized steep slope behind her. Square 1:1.
```

### ④ 桜ライドで写真を撮る（季節もの・春）
使い道: 春の走り始めポスト

```
[共通の指定]
Under a row of blooming cherry blossom trees, she holds up a small camera to take a photo, standing on tiptoe, petals falling around her and one petal landing on her helmet brim. Soft pastel pink and light blue palette. Portrait 4:5.
```

### ⑤ 決めポーズ（ピース・上半身）
使い道: 診断結果の答え合わせポスト、アイコン、スタンプ風の素材

```
[共通の指定]
Upper-body close-up, facing the viewer, cheerful peace sign right next to her visor, head slightly tilted, ponytail swinging to one side, bright pink sparkles around her. Plain transparent or very dark (#0A0A0F) background. Square 1:1.
```

### うまくいかないとき
- **自転車が崩れる** → ①に「simple flat-color bicycle, no spokes detail」を足す。それでもだめなら、自転車なしで走るポーズ（押して歩く）に変える
- **ツインテールになる** → 共通の指定の「not twin tails」を文の先頭に移す。参照画像の後ろ姿が見える角度を選ぶ
- **顔が出てしまう** → 「face fully hidden by the glowing visor」を足す
- **別人っぽい** → 参照画像を1枚だけにして、共通の指定以外の飾りの説明を減らす
