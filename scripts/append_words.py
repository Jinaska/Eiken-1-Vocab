#!/usr/bin/env python3
# Add final 48 words to reach 300 total

words = [
{"w":"propitious","m":"好都合な","p":"adj","s":"The timing of BTS's debut was propitious, coinciding with the rise of social media.","j":"BTSのデビューのタイミングはSNSの台頭と重なり、好都合だった。"},
{"w":"quixotic","m":"非現実的な、理想主義の","p":"adj","s":"What seemed quixotic—a K-pop group conquering Billboard—became reality with BTS.","j":"K-popグループがビルボードを制覇するという非現実的に思えたことがBTSで現実になった。"},
{"w":"ravenous","m":"貪欲な","p":"adj","s":"Fans are ravenous for any behind-the-scenes content from BTS.","j":"ファンはBTSの舞台裏コンテンツに貪欲だ。"},
{"w":"sanguine","m":"楽観的な","p":"adj","s":"BTS remains sanguine about the future of music as a force for unity.","j":"BTSは団結の力としての音楽の未来に楽観的であり続けている。"},
{"w":"temerity","m":"無謀さ、大胆さ","p":"noun","s":"BTS had the temerity to challenge music industry conventions from the start.","j":"BTSは最初から音楽業界の慣習に挑戦する大胆さを持っていた。"},
{"w":"unctuous","m":"愛想のよすぎる","p":"adj","s":"BTS avoids unctuous flattery, preferring genuine and heartfelt interactions with fans.","j":"BTSは愛想のよすぎるお世辞を避け、ファンとの誠実で心からの交流を好む。"},
{"w":"veracious","m":"真実を語る","p":"adj","s":"BTS is known for being veracious in their interviews about industry challenges.","j":"BTSは業界の課題についてのインタビューで真実を語ることで知られている。"},
{"w":"amenable","m":"従順な、素直な","p":"adj","s":"BTS is amenable to constructive feedback from fans and collaborators alike.","j":"BTSはファンとコラボレーターの両方からの建設的なフィードバックに素直だ。"},
{"w":"bolster","m":"強化する","p":"verb","s":"Fan projects bolster BTS's confidence during challenging times.","j":"ファンプロジェクトは困難な時期にBTSの自信を強化する。"},
{"w":"copious","m":"豊富な","p":"adj","s":"BTS produces copious amounts of free content for fans on various platforms.","j":"BTSは様々なプラットフォームでファンのために豊富な量の無料コンテンツを制作している。"},
{"w":"deftly","m":"巧みに","p":"adv","s":"BTS deftly blends multiple musical genres into cohesive and innovative tracks.","j":"BTSは複数の音楽ジャンルを巧みに統合的で革新的なトラックにブレンドしている。"},
{"w":"eulogy","m":"賛辞、追悼の辞","p":"noun","s":"Fans write eulogies for each BTS era as the group evolves their concept.","j":"ファンはグループがコンセプトを進化させるたびに各BTS時代への賛辞を書く。"},
{"w":"furtive","m":"こっそりした","p":"adj","s":"BTS members exchange furtive glances on stage that fans love to analyze.","j":"BTSメンバーはステージ上でこっそりした視線を交わし、ファンはそれを分析するのが大好きだ。"},
{"w":"grandiose","m":"壮大な","p":"adj","s":"BTS's concert productions are grandiose in scale yet intimate in emotion.","j":"BTSのコンサート制作は規模において壮大でありながら感情においては親密だ。"},
{"w":"hedonistic","m":"快楽主義の","p":"adj","s":"BTS rejects a purely hedonistic lifestyle, emphasizing meaningful connections instead.","j":"BTSは純粋に快楽主義的な生活スタイルを否定し、代わりに意味のあるつながりを強調している。"},
{"w":"illustrious","m":"輝かしい","p":"adj","s":"BTS has built an illustrious career that spans over a decade.","j":"BTSは10年以上にわたる輝かしいキャリアを築いてきた。"},
{"w":"judicature","m":"司法権","p":"noun","s":"The judicature of intellectual property protects BTS's creative works globally.","j":"知的財産の司法権はBTSの創造的作品を世界的に保護している。"},
{"w":"laudable","m":"称賛に値する","p":"adj","s":"BTS's commitment to donating to charitable causes is truly laudable.","j":"慈善活動への寄付に対するBTSの取り組みは称賛に値する。"},
{"w":"moribund","m":"瀕死の","p":"adj","s":"K-pop's international prospects seemed moribund before BTS revitalized the genre.","j":"BTSがジャンルを活性化する前、K-popの国際的な見通しは瀕死に見えた。"},
{"w":"nefarious","m":"極悪な","p":"adj","s":"BTS has spoken out against the nefarious exploitation of young trainees.","j":"BTSは若い練習生の極悪な搾取に反対の声を上げている。"},
{"w":"orator","m":"演説者","p":"noun","s":"RM proved himself a skilled orator with his powerful speeches at the United Nations.","j":"RMは国連での力強いスピーチで優れた演説者であることを証明した。"},
{"w":"pedestrian","m":"平凡な","p":"adj","s":"BTS elevates even pedestrian topics into artful musical expressions.","j":"BTSは平凡なトピックさえも芸術的な音楽表現に昇華させる。"},
{"w":"redolent","m":"香り漂う、連想させる","p":"adj","s":"BTS's Spring Day is redolent of both longing and hope.","j":"BTSのSpring Dayは切望と希望の両方を連想させる。"},
{"w":"stigmatize","m":"烙印を押す","p":"verb","s":"BTS has worked to destigmatize mental health issues through their music and campaigns.","j":"BTSは音楽やキャンペーンを通じてメンタルヘルスの問題への烙印を取り除くために活動している。"},
{"w":"truculent","m":"攻撃的な","p":"adj","s":"BTS never responds in a truculent manner to criticism, choosing grace instead.","j":"BTSは批判に対して攻撃的な態度で応じることなく、代わりに品位を選ぶ。"},
{"w":"unprecedented","m":"前代未聞の","p":"adj","s":"BTS's achievement of multiple Billboard number ones was unprecedented for an Asian act.","j":"複数のビルボード1位を達成したBTSの功績はアジアのアーティストとしては前代未聞だった。"},
{"w":"volition","m":"意志","p":"noun","s":"BTS members chose military service of their own volition, earning public respect.","j":"BTSメンバーは自分自身の意志で兵役を選び、世間の尊敬を得た。"},
{"w":"acerbic","m":"辛辣な","p":"adj","s":"Suga's acerbic wit in his rap lyrics adds edge and authenticity to BTS's music.","j":"Sugaのラップ歌詞での辛辣なウィットがBTSの音楽にエッジと authenticity を加えている。"},
{"w":"bemoan","m":"嘆く","p":"verb","s":"Fans bemoan the fact that BTS concerts sell out within seconds.","j":"ファンはBTSのコンサートが数秒で完売してしまう事実を嘆いている。"},
{"w":"cryptic","m":"謎めいた","p":"adj","s":"BTS frequently posts cryptic teasers that send ARMY into a frenzy of speculation.","j":"BTSは頻繁に謎めいたティーザーを投稿し、ARMYを推測の狂乱に送り込む。"},
{"w":"dissonance","m":"不協和音、不一致","p":"noun","s":"BTS explores the dissonance between societal ideals and personal reality.","j":"BTSは社会の理想と個人の現実との不一致を探求している。"},
{"w":"expedient","m":"好都合な、得策の","p":"adj","s":"Rather than taking the expedient route of English-only songs, BTS stayed true to Korean.","j":"英語だけの曲という好都合なルートを取る代わりに、BTSは韓国語に忠実であり続けた。"},
{"w":"fiasco","m":"大失敗","p":"noun","s":"What critics predicted would be a fiasco turned into BTS's greatest triumph.","j":"批評家が大失敗になると予測したことがBTSの最大の勝利に変わった。"},
{"w":"harbinger","m":"前兆","p":"noun","s":"BTS's early social media success was a harbinger of the digital revolution in music.","j":"BTSの初期のSNSでの成功は音楽におけるデジタル革命の前兆だった。"},
{"w":"iconoclastic","m":"因習打破の","p":"adj","s":"BTS's iconoclastic approach to music production has inspired a new generation of artists.","j":"BTSの因習打破の音楽制作アプローチは新世代のアーティストを鼓舞している。"},
{"w":"languid","m":"気だるい","p":"adj","s":"Jungkook's languid movements in slow choreography sections mesmerize audiences.","j":"スローな振り付けセクションでのジョングクの気だるい動きは観客を魅了する。"},
{"w":"malleable","m":"順応性のある","p":"adj","s":"BTS's sound is malleable, adapting to different genres while maintaining their identity.","j":"BTSのサウンドは順応性があり、アイデンティティを維持しながら異なるジャンルに適応する。"},
{"w":"nonchalance","m":"無頓着さ","p":"noun","s":"BTS performs with a nonchalance that belies the intense preparation behind each show.","j":"BTSは各ショーの背後にある激しい準備を感じさせない無頓着さで公演する。"},
{"w":"opulence","m":"豪華さ","p":"noun","s":"The opulence of BTS's stage designs creates an immersive concert experience.","j":"BTSのステージデザインの豪華さは没入感のあるコンサート体験を作り出す。"},
{"w":"pernicious","m":"有害な","p":"adj","s":"BTS speaks out against the pernicious effects of cyberbullying on young people.","j":"BTSは若者へのサイバーいじめの有害な影響に反対の声を上げている。"},
{"w":"quagmire","m":"窮地、泥沼","p":"noun","s":"BTS navigated the quagmire of international politics with diplomatic grace.","j":"BTSは国際政治の泥沼を外交的な品位で切り抜けた。"},
{"w":"replete","m":"満ちた","p":"adj","s":"BTS's discography is replete with songs that address universal human emotions.","j":"BTSのディスコグラフィーは普遍的な人間の感情に取り組む曲で満ちている。"},
{"w":"sycophant","m":"おべっか使い","p":"noun","s":"BTS surrounds themselves with honest advisors rather than sycophants.","j":"BTSはおべっか使いではなく正直なアドバイザーで自分たちを囲んでいる。"},
{"w":"tepid","m":"ぬるい、生ぬるい","p":"adj","s":"The initially tepid response from Western media eventually transformed into enthusiastic coverage.","j":"西洋メディアからの当初の生ぬるい反応は最終的に熱心な報道に変わった。"},
{"w":"usurious","m":"法外な","p":"adj","s":"BTS advocates against usurious ticket resale practices that hurt genuine fans.","j":"BTSは本当のファンを傷つける法外なチケット転売行為に反対している。"},
{"w":"vernacular","m":"日常語、方言","p":"noun","s":"BTS incorporates Korean vernacular and slang to keep their lyrics authentic.","j":"BTSは歌詞を本物にするために韓国の日常語やスラングを取り入れている。"},
{"w":"winsome","m":"魅力的な","p":"adj","s":"Jungkook's winsome stage presence captivates audiences of all ages.","j":"ジョングクの魅力的なステージプレゼンスはすべての年齢の観客を魅了する。"},
{"w":"axiom","m":"公理、自明の理","p":"noun","s":"It has become an axiom in the music industry that BTS changed the game forever.","j":"BTSがゲームを永遠に変えたことは音楽業界の公理となっている。"},
]

with open('js/words.js', 'r') as f:
    content = f.read()

content = content.rstrip()
if content.endswith('];'):
    content = content[:-2]

lines = []
for w in words:
    line = f'    {{ word: "{w["w"]}", meaning: "{w["m"]}", partOfSpeech: "{w["p"]}", btsSentence: "{w["s"]}", btsSentenceJa: "{w["j"]}" }},'
    lines.append(line)

content += '\n' + '\n'.join(lines) + '\n];\n'

with open('js/words.js', 'w') as f:
    f.write(content)

# Count total
count = content.count('word:')
print(f'Total words now: {count}')
