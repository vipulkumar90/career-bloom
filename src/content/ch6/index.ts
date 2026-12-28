import type { Chapter } from '../types'
import { c6l1 } from './c6-l1'
import { c6l2 } from './c6-l2'
import { c6l3 } from './c6-l3'
import { c6l4 } from './c6-l4'
import { c6l5 } from './c6-l5'
import { c6l6 } from './c6-l6'
import { c6l7 } from './c6-l7'
import { c6l8 } from './c6-l8'

export const chapter6: Chapter = {
  n: 6,
  island: 'Lantern Bay',
  segmentGoals: [
    'これまでの旅で出会ったことばを、耳で確かめよう。',
    'おかえりの一言から次の約束まで、声に出そう。',
    'クローバーの話を聴いて、いっしょに次の一歩を見つけよう。',
    '相談の道のりを、英語でまとめよう。',
  ],
  unlocks: [
    '六つの島の相談室にランタンがともり、一つのネットワークになった。',
    'タンジーが、自分の小さな相談室を開くことになった。',
    'クローバーの新しいパン屋さんを、町のみんなが手伝いはじめた。',
  ],
  lessons: [c6l1, c6l2, c6l3, c6l4, c6l5, c6l6, c6l7, c6l8],
  bonus: [
    {
      id: 'bonus-c6-a',
      title: 'Letters from Every Island',
      titleJa: 'すべての島からの手紙',
      availableAfter: 'c6-l8',
      lines: [
        {
          who: 'narrator',
          en: 'It is spring. At sunset, a lantern shines on each of the six islands. Aunt Rowan pours the tea, and Kibi rolls in with a full basket.',
          ja: '春。日が沈むころ、六つの島それぞれにランタンが光る。ローワンおばさんがお茶をいれ、キビがかごをいっぱいにしてやってくる。',
        },
        {
          who: 'client',
          name: 'Kibi',
          en: 'Letters for {{office}}! And today, someone asked ME for directions!',
          ja: '{{office}}に、お手紙です！ それに今日は、ぼくが道をきかれたんですよ！',
        },
        {
          who: 'client',
          name: 'Gearwell',
          en: '"I say good morning to everyone at the Circuit Grove desk. Yesterday a bee came in. She had no appointment. We talked for an hour."',
          ja: '「サーキットグローブの窓口で、みなさんに『おはようございます』と言っています。きのうは、ハチが来ました。予約はなし。一時間、話しました。」',
        },
        {
          who: 'client',
          name: 'Ripple',
          en: '"A child asked me why the river was brown after the storm. I explained it for so long that we both missed lunch. Do you remember when I liked nothing?"',
          ja: '「嵐のあと、川はどうして茶色いのって、子どもにきかれました。夢中で説明していたら、二人とも昼ごはんを食べそこねたんです。『好きなものがない』って言っていたぼくを、覚えていますか？」',
        },
        {
          who: 'client',
          name: 'Bramble',
          en: '"People still ask me about my big decision. I tell them this: I still carry happy news, and my legs are still short."',
          ja: '「あの大きな決断のこと、今でもきかれます。そんなときは、こう答えるんです。今もうれしい知らせを運んでいるし、足は今も短いよって。」',
        },
        {
          who: 'client',
          name: 'Marlo',
          en: '"Every Sunday, my mother and I drink tea together. She said that I talked about boats too much. Then she asked me about the boats."',
          ja: '「日曜日は、母とお茶を飲みます。船の話ばかりだと言われました。そのあと、船のことをきいてくるんですよ。」',
        },
        {
          who: 'client',
          name: 'Hazel',
          en: '"I was teaching on the mountain when it started to snow. So we studied snow. Two jobs, one very good day."',
          ja: '「山で授業をしていたら、雪が降りだしました。だから、雪の勉強をしたんです。仕事は二つ、最高の一日は一つ。」',
        },
        {
          who: 'client',
          name: 'Wren',
          en: '"I have sixty song books now. Last week, a whole village sang on a stage. I sat in the last row and wrote it all down. I was so happy."',
          ja: '「歌のノートは、60冊になりました。先週、村じゅうの人がステージで歌ったんです。わたしはいちばん後ろの席で、全部書きとめました。とても幸せでした。」',
        },
        {
          who: 'client',
          name: 'Tansy',
          en: '"My first client in my own office was very quiet. I wanted to talk. Then I remembered what you did, and I just listened."',
          ja: '「自分の相談室に来た最初の相談者さんは、とても静かな人でした。つい話したくなったけど、お二人のことを思い出して、ただ聴きました。」',
        },
        {
          who: 'client',
          name: 'Clover',
          en: '"Everyone in town carried one chair up the hill. Now, every morning, I say \'Good morning!\' from behind the long table. The ducks can hear me from the road!"',
          ja: '「町のみんなが、いすを一つずつ丘の上まで運んでくれました。今は毎朝、長いテーブルの向こうから『おはようございます！』って言っています。外の道にいるアヒルさんたちにも、ちゃんと聞こえるんですよ！」',
        },
        {
          who: 'companion',
          en: "When I first woke up, I didn't know why people say that they are fine. Now I know: just ask again, gently. {{player}}, what will we do tomorrow?",
          ja: '目をさましたばかりのころ、みんながどうして「だいじょうぶ」って言うのか、わからなかった。今はわかるよ。もう一度、そっときけばいいんだ。{{player}}、明日は何をする？',
        },
        {
          who: 'player',
          en: "Tomorrow? We'll open the door, put out two chairs, and listen.",
          ja: '明日？ ドアを開けて、いすを二つ出して、聴くんだよ。',
        },
      ],
    },
    {
      id: 'bonus-c6-b',
      title: "Wren's Unexpected Song",
      titleJa: 'レンの思いがけない歌',
      availableAfter: 'c6-l2',
      lines: [
        {
          who: 'narrator',
          en: 'The day of the storm. A ferry is crossing a gray sea. Wren is sitting alone on the deck with one small bag.',
          ja: '嵐の日。フェリーが灰色の海をわたっている。レンは小さなかばんを一つ持って、甲板にひとりで座っている。',
        },
        {
          who: 'client',
          name: 'Wren',
          en: "I went all that way, and I'm coming home with a bag of old notebooks.",
          ja: 'あんなに遠くまで行ったのに、持って帰るのは古いノートの入ったかばんだけか。',
        },
        {
          who: 'narrator',
          en: 'Near her, an old puffin is sitting on a box of lamp oil. He is humming, low and slow.',
          ja: '近くで、年取ったパフィンがランプ油の箱に腰かけている。低く、ゆっくりとハミングしている。',
        },
        {
          who: 'client',
          name: 'Wren',
          en: "Excuse me. I'm sorry, I was listening. I know hundreds of songs, but I don't know that one. What is it?",
          ja: 'あの、ごめんなさい、聴いてしまって。何百曲も知っているのに、それは知らないんです。何の歌ですか？',
        },
        {
          who: 'client',
          name: 'Tully',
          en: 'This? My grandmother sang it when the lamps went out. Nobody asks about it now.',
          ja: 'これかい？ ランプが消えると、ばあさんが歌ってくれたんじゃよ。今じゃ、だれもきいてこんがね。',
        },
        { who: 'client', name: 'Wren', en: 'May I write it down?', ja: '書きとめてもいいですか？' },
        {
          who: 'client',
          name: 'Tully',
          en: 'You want to write it down? Most people ask me to stop.',
          ja: '書きとめたい？ たいていは、やめてくれと言われるんじゃが。',
        },
        {
          who: 'narrator',
          en: 'He hums, and she writes. Again and again. Neither of them sees the dark clouds behind the ferry.',
          ja: 'パフィンがハミングし、レンが書く。何度も、何度も。フェリーの後ろの黒い雲に、二人とも気づかない。',
        },
        {
          who: 'client',
          name: 'Tully',
          en: 'There are more of these, you know. Every island has old songs. Somebody needs to remember them.',
          ja: 'こういう歌は、まだまだあるんじゃよ。どの島にも、古い歌がある。だれかが覚えておかんとな。',
        },
        {
          who: 'narrator',
          en: 'Then the wind hits the ferry. "We can\'t go on!" the captain shouts. "We\'re stopping at Lantern Bay!"',
          ja: 'そのとき、風がフェリーにぶつかる。「これ以上は進めません！」船長がさけぶ。「ランタン・ベイにとまります！」',
        },
        {
          who: 'client',
          name: 'Tully',
          en: "Well, that's my home. Are you in a hurry, young bird?",
          ja: 'おや、わしの島じゃ。お急ぎかね、お若いの？',
        },
        {
          who: 'client',
          name: 'Wren',
          en: 'I was. But I have three more pages in this notebook.',
          ja: '急いでいました。でも、このノート、あと3ページ残っているんです。',
        },
      ],
    },
  ],
}
