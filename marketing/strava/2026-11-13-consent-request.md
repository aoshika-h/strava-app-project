# Strava への問い合わせメール（下書き）

- 宛先: developers@strava.com
- 送信者: veloava@aoshika.net
- 送る前に埋める: 【Client ID】（https://www.strava.com/settings/api に表示）

---

**Subject:** Request for consent to announce VeloAva / questions about sharing (Client ID: 【Client ID】)

Hello Strava Developer Team,

Thank you for approving VeloAva for the production rate limits in November.

VeloAva is a small web app that I develop personally. It reads a user's own rides through the Strava API and shows the user a "cyclist type" character (6 types) based on their own data.
https://veloava.vercel.app

Before introducing the app to other riders, I would like to ask for your consent and confirm some points of the Strava API Policy.

1. Announcement (Section 4.6)
I would like to post about VeloAva on X and on my own Strava account. The post would say that the app uses Strava ride data, for example: "I made a web app that shows your cyclist type from your Strava rides." The post will not use the Strava logo and will not say the app is official or endorsed by Strava.
May I have your written consent for this kind of post?

2. Users sharing their own result (Section 6.2)
On the result page, the user can share an image of their character by their own action (share button). The image and the shared link contain only the character type (for example "Climber") and the character illustration. They do not contain the user's name, profile photo, activity data, or scores.
Is this kind of user-initiated sharing allowed?

3. Saving the last result in the user's browser (Section 6.2)
To show "how your type changed since last time", VeloAva saves only the character type, five scores (0-100), the analysis period (3 months, 6 months or 1 year) and the date in the user's own browser (localStorage). This is not sent to our server, and we do not store any Strava Data on our server.
Is this allowed beyond seven days, or should we delete it after seven days?

4. Usage counting (Section 5.4)
We use Google Analytics to count page views and button clicks. To be safe, we do not send the user's character type, scores or any other Strava Data to Google Analytics, and we remove the result data from the page URL before it is sent.
Shared links open a public character page, such as /c/climber_female. Because the character in this URL comes from the sharer's result, we currently count views of these pages only as a total, not per character.
Would it be allowed to count page views per character page, or to include the character type in the share event?

5. Affiliate links (monetization)
In the future, I am thinking about adding affiliate links (for example, cycling gear on Amazon) to cover hosting costs. The links would be on the public character pages and would be the same for every visitor (for example, "gear popular with climbers"). They would not be chosen based on any user's Strava Data, and they would not appear on the user's result page.
Would this kind of affiliate link be allowed? If not, is there any form of monetization that you allow?

If any of these points is not allowed, I will change the app accordingly.

Thank you for your time.

Best regards,
Hideyuki Aoshika
VeloAva
veloava@aoshika.net

---

## 日本語訳（確認用）

件名：VeloAva の告知への同意のお願いと、シェアについての質問（Client ID: 【Client ID】）

先週は VeloAva の本番利用を承認いただきありがとうございました。

VeloAva は個人で開発している小さなWebアプリで、Strava API でユーザー本人のライドを読み込み、本人のデータからサイクリストタイプ（6種類のキャラクター）を表示します。

他のライダーに紹介する前に、同意のお願いと Strava API Policy についての確認をさせてください。

1. 告知（4.6条）
X と自分の Strava アカウントで VeloAva を紹介したいです。投稿には「Strava のライドからサイクリストタイプがわかるWebアプリを作った」のように、Strava のデータを使っていることを書きます。Strava のロゴは使わず、公式・推奨とも書きません。この投稿について書面で同意をいただけますか。

2. ユーザー本人による結果のシェア（6.2条）
結果ページでは、ユーザーが自分でボタンを押してキャラ画像をシェアできます。画像とリンクに含まれるのはキャラのタイプとイラストだけで、名前・プロフィール写真・アクティビティデータ・スコアは含みません。このような本人によるシェアは許可されますか。

3. 前回の結果をブラウザに保存すること（6.2条）
「前回からのタイプの変化」を表示するため、キャラのタイプ・5つのスコア（0〜100）・分析期間（3ヶ月／6ヶ月／1年）・日付だけをユーザー本人のブラウザ（localStorage）に保存しています。サーバーには送らず、Strava のデータをサーバーに保存することもありません。7日を超えて保存してよいか、7日で消すべきか教えてください。

4. 利用数の計測（5.4条）
Google Analytics でページビューとボタンのクリック数を数えています。念のため、ユーザーのキャラのタイプ・スコアなどの Strava のデータは Google Analytics に送らず、ページの URL からも結果のデータを消してから送っています。
シェアされたリンクは /c/climber_female のような公開のキャラ紹介ページを開きます。この URL のキャラはシェアした人の結果なので、今はこれらのページの閲覧数をキャラ別にせず、合計だけを数えています。
キャラ紹介ページの閲覧数をキャラ別に数えること、またはシェアのイベントにキャラのタイプを含めることは許可されますか。

5. アフィリエイトリンク（収益化）
将来、サーバー代をまかなうためにアフィリエイトリンク（例: Amazon の自転車用品）を置くことを考えています。置くのは公開のキャラ紹介ページで、見に来た人全員に同じもの（例:「クライマーに人気の機材」）を出します。ユーザーの Strava のデータに合わせて選ぶことはせず、ユーザーの結果ページにも出しません。
このようなアフィリエイトリンクは許可されますか。許可されない場合、認められている収益化の方法はありますか。

許可されない点があれば、アプリ側で対応します。

---

## メモ

- AIコメント機能（5.3条）はすでに削除済みなので、このメールでは触れていない
- 2026-12: 4を今の計測（キャラ紹介ページの閲覧数を合計だけで数えている）に合わせて書き直し、5（アフィリエイト）を追加。収益化するなら Vercel の無料プラン（Hobby）は商用不可なので、有料プランへの切り替えも必要になる
- 返事が来るまでは、X の告知で「Strava」という言葉を出さない形にしておくと安全（例:「ライドデータからサイクリストタイプを診断するアプリ作った」）
