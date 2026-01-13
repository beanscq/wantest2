import { Scene, CharacterId, RebuttalType, MiniGameType } from '../types';
import { BACKGROUNDS } from '../constants';

export const GAME_SCRIPT: Record<string, Scene> = {
  'start': {
    id: 'start',
    background: BACKGROUNDS.CAMPUS_GATE,
    chapterName: '第一章：初入FB楼',
    location: '洗脚利物浦大学 校门口',
    text: '又是洗脚利物浦大学平凡的一天。我正盘算着午饭吃什么，却被远处FB楼传来的喧闹声吸引了。',
    nextSceneId: 'entry_1'
  },
  'entry_1': {
    id: 'entry_1',
    background: BACKGROUNDS.FB_BUILDING,
    location: 'FB楼 G层',
    text: '这栋红砖堡里，似乎正在举行某种招新活动。',
    nextSceneId: 'entry_2'
  },
  'entry_2': {
    id: 'entry_2',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    speakerName: '打着唇钉的女子',
    text: '喂！那个发呆的！没错，就是你。过来试试我们的“真心话大辩论”。',
    choices: [
      { text: '（有些犹豫）我不太擅长辩论...', nextSceneId: 'entry_3_hesitate' },
      { text: '好啊，辩题是什么？', nextSceneId: 'entry_3_bold', affectionImpact: { laoge: 2 } }
    ]
  },
  'entry_3_hesitate': {
    id: 'entry_3_hesitate',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    speakerName: '牢歌',
    text: '不擅长才要练！听好了，辩题是：“暗恋时是否应该主动表白”。我是反方：不该表白。请开始你的表演！',
    nextSceneId: 'minigame_laoge'
  },
  'entry_3_bold': {
    id: 'entry_3_bold',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    speakerName: '牢歌',
    text: '爽快！辩题是：“暗恋时是否应该主动表白”。我是反方：不该表白。让我看看你的成色！',
    nextSceneId: 'minigame_laoge'
  },
  'minigame_laoge': {
    id: 'minigame_laoge',
    background: BACKGROUNDS.FB_BUILDING,
    text: '面对牢歌的攻势，我必须迅速做出回应。',
    isMiniGame: true,
    miniGameType: MiniGameType.Debate,
    miniGameTarget: CharacterId.LaoGe,
    miniGameStatement: '暗恋的美好在于那种暧昧的张力，一旦捅破，很可能连朋友都没得做。风险溢价太高，表白是逻辑上的亏损行为！',
    choices: [
      { text: '（逻辑型）即使朋友关系断裂，也排除了未来的不确定性，这是一种止损。', nextSceneId: 'laoge_response_logic', rebuttalType: RebuttalType.Logic, affectionImpact: { laoge: 3 } },
      { text: '（情感型）如果爱意是一颗种子，不让它破土而出，它只会烂在心里。', nextSceneId: 'laoge_response_emotion', rebuttalType: RebuttalType.Emotion, affectionImpact: { laoge: 5 } },
      { text: '（数据型）根据统计，暗恋表白的成功率虽然只有30%，但拒绝后复原率极高。', nextSceneId: 'laoge_response_wrong', rebuttalType: RebuttalType.Data }
    ]
  },
  'laoge_response_logic': {
    id: 'laoge_response_logic',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    text: '呵，有点意思。虽然逻辑还有漏洞，但这种气势我中意！我是辩论队的牢歌，记住这个名字。',
    nextSceneId: 'meet_wenfu'
  },
  'laoge_response_emotion': {
    id: 'laoge_response_emotion',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    text: '呵，有点意思。虽然逻辑还有漏洞，但这种气势我中意！我是辩论队的牢歌，记住这个名字。',
    nextSceneId: 'logic_match_laoge_tutorial'
  },
  'laoge_response_emotion_skip': {
    id: 'laoge_response_emotion_skip',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    text: '呵，有点意思。虽然逻辑还有漏洞，但这种气势我中意！我是辩论队的牢歌，记住这个名字。',
    nextSceneId: 'meet_wenfu'
  },
  'laoge_response_wrong': {
    id: 'laoge_response_wrong',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    text: '太干瘪了！这种充满水分的数据怎么能打动人心？不过，你这呆头呆脑的样子倒是挺有趣的。',
    nextSceneId: 'meet_wenfu'
  },
  'logic_match_laoge_tutorial': {
    id: 'logic_match_laoge_tutorial',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    speakerName: '牢歌',
    text: '既然你通过了第一关，那就来试试这个吧。这是一个逻辑匹配游戏，就像"羊了个羊"那样的消消乐。规则很简单：点击上方被遮挡的方块，将相同类型的论点收集到下方的槽位中。',
    nextSceneId: 'logic_match_laoge_tutorial2'
  },
  'logic_match_laoge_tutorial2': {
    id: 'logic_match_laoge_tutorial2',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    speakerName: '牢歌',
    text: '每收集三个相同类型的论点，它们就会被消除。方块是分层的，只有上层的方块没有被遮挡时才能点击。下方的槽位最多只能放7个方块，如果槽位满了还没有消除，那就输了。敢挑战吗？',
    nextSceneId: 'logic_match_laoge'
  },
  'logic_match_laoge': {
    id: 'logic_match_laoge',
    background: BACKGROUNDS.FB_BUILDING,
    text: '牢歌拿出一个复杂的逻辑匹配游戏，眼中闪烁着挑战的光芒。',
    isMiniGame: true,
    miniGameType: MiniGameType.LogicMatch,
    miniGameTarget: CharacterId.LaoGe,
    nextSceneId: 'logic_match_laoge_complete'
  },
  'logic_match_laoge_complete': {
    id: 'logic_match_laoge_complete',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.LaoGe,
    text: '（牢歌嘴角上扬）不错嘛，看来你还有点本事。以后跟着我，我罩着你。',
    nextSceneId: 'meet_wenfu'
  },
  'meet_wenfu': {
    id: 'meet_wenfu',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.WenFu,
    text: '牢歌，别吓着新人。',
    nextSceneId: 'wenfu_intro'
  },
  'wenfu_intro': {
    id: 'wenfu_intro',
    background: BACKGROUNDS.FB_BUILDING,
    character: CharacterId.WenFu,
    text: '你好，我是校辩论队的队长温福。你的反应很快，我们队现在正缺一个像你这样思维敏捷的“奇兵”。',
    choices: [
      { text: '谢谢夸奖，但我真的可以吗？', nextSceneId: 'ch1_end', affectionImpact: { wenfu: 1 } },
      { text: '如果是温队邀请的话，我可以试试。', nextSceneId: 'ch1_end', affectionImpact: { wenfu: 3 } }
    ]
  },
  'ch1_end': {
    id: 'ch1_end',
    background: BACKGROUNDS.FB_BUILDING,
    text: '就这样，我莫名其妙地开启了在FB楼的辩手生涯。',
    nextSceneId: 'ch2_start'
  },
  'ch2_start': {
    id: 'ch2_start',
    background: BACKGROUNDS.LIBRARY,
    chapterName: '第二章：逻辑与心跳的拉锯',
    location: '校图书馆 3楼',
    text: '周二的下午，我正对着一份辩论大纲发愁，温福推了推眼镜，坐在了我对面。',
    nextSceneId: 'wenfu_library'
  },
  'wenfu_library': {
    id: 'wenfu_library',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    text: '这一部分的归谬逻辑不够严谨。需要我帮你推导一下吗？',
    choices: [
      { text: '拜托了，温福大神！', nextSceneId: 'library_wenfu_study', affectionImpact: { wenfu: 5 } },
      { text: '我自己再琢磨琢磨。', nextSceneId: 'library_wenfu_self', affectionImpact: { wenfu: 1 } }
    ]
  },
  'library_wenfu_study': {
    id: 'library_wenfu_study',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    text: '（他耐心地在白纸上划着线）论证"我方成立、对方不必然成立"固然重要，而且是必要的基础，但是更重要的是："为什么对方也成立、我方也成立，双方都成立，但是最后还是我方成立"这是辩论中最重要的交锋。论证明白了吗？',
    nextSceneId: 'logic_match_wenfu_tutorial'
  },
  'library_wenfu_study_skip': {
    id: 'library_wenfu_study_skip',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    text: '（他耐心地在白纸上划着线）论证"我方成立、对方不必然成立"固然重要，而且是必要的基础，但是更重要的是："为什么对方也成立、我方也成立，双方都成立，但是最后还是我方成立"这是辩论中最重要的交锋。论证明白了吗？',
    nextSceneId: 'meet_songyu'
  },
  'logic_match_wenfu_tutorial': {
    id: 'logic_match_wenfu_tutorial',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    speakerName: '温福',
    text: '不过，光听理论是不够的。我给你准备了一个逻辑匹配训练，就像"羊了个羊"那样的消消乐游戏。规则很简单：点击上方被遮挡的方块，将相同类型的论点收集到下方的槽位中。每收集三个相同类型的论点，它们就会被消除。',
    nextSceneId: 'logic_match_wenfu_tutorial2'
  },
  'logic_match_wenfu_tutorial2': {
    id: 'logic_match_wenfu_tutorial2',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    speakerName: '温福',
    text: '注意，方块是分层的，只有上层的方块没有被遮挡时才能点击。下方的槽位最多只能放7个方块，如果槽位满了还没有消除，那就输了。试试看，你能理清我的逻辑吗？',
    nextSceneId: 'logic_match_wenfu'
  },
  'logic_match_wenfu': {
    id: 'logic_match_wenfu',
    background: BACKGROUNDS.LIBRARY,
    text: '温福递给你一张复杂的逻辑图谱，上面交织着各种论点。',
    isMiniGame: true,
    miniGameType: MiniGameType.LogicMatch,
    miniGameTarget: CharacterId.WenFu,
    nextSceneId: 'logic_match_wenfu_complete'
  },
  'logic_match_wenfu_complete': {
    id: 'logic_match_wenfu_complete',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    text: '（温福推了推眼镜，眼中闪过一丝赞赏）不错，你的逻辑思维能力超出我的预期。看来你确实有成为优秀辩手的潜质。',
    nextSceneId: 'meet_songyu'
  },
  'library_wenfu_self': {
    id: 'library_wenfu_self',
    background: BACKGROUNDS.LIBRARY,
    character: CharacterId.WenFu,
    text: '有追求是好事。如果卡住了，随时找我。',
    nextSceneId: 'meet_songyu'
  },
  'meet_songyu': {
    id: 'meet_songyu',
    background: BACKGROUNDS.CANTEEN,
    location: '学生第二食堂',
    text: '饭点时间，颂宇一阵风似地端着餐盘冲了过来。',
    nextSceneId: 'songyu_intro'
  },
  'songyu_intro': {
    id: 'songyu_intro',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '嘿！学姐/学长！我刚买了这个新品番茄饭，你说，番茄到底是水果还是蔬菜？我觉得这简直是逻辑学界的终极难题！',
    choices: [
      { text: '（认真思考）从植物学角度是水果。', nextSceneId: 'songyu_logic', affectionImpact: { songyu: 1 } },
      { text: '（笑着说）能让你吃饱的就是好菜！', nextSceneId: 'songyu_emotion', affectionImpact: { songyu: 5 } }
    ]
  },
  'songyu_logic': {
    id: 'songyu_logic',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '啊，学姐你跟温福队长越来越像了... 不过你说得对！',
    nextSceneId: 'logic_match_songyu_tutorial'
  },
  'songyu_logic_skip': {
    id: 'songyu_logic_skip',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '啊，学姐你跟温福队长越来越像了... 不过你说得对！',
    nextSceneId: 'meet_yichen'
  },
  'songyu_emotion': {
    id: 'songyu_emotion',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '哈哈！没错！跟聪明人吃饭就是省心！对了，我最近发现了一个超好玩的游戏，就像"羊了个羊"那样的消消乐，你要不要试试？',
    nextSceneId: 'logic_match_songyu_tutorial'
  },
  'songyu_emotion_skip': {
    id: 'songyu_emotion_skip',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '哈哈！没错！跟聪明人吃饭就是省心！',
    nextSceneId: 'meet_yichen'
  },
  'logic_match_songyu_tutorial': {
    id: 'logic_match_songyu_tutorial',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    speakerName: '颂宇',
    text: '规则超简单！就是点击上方那些叠在一起的方块，把相同类型的收集到下面的槽位里。每集齐三个就能消除！就像番茄是水果还是蔬菜，你得把它们归类清楚！',
    nextSceneId: 'logic_match_songyu_tutorial2'
  },
  'logic_match_songyu_tutorial2': {
    id: 'logic_match_songyu_tutorial2',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    speakerName: '颂宇',
    text: '不过要注意哦，方块是分层的，只有最上面的才能点。下面的槽位最多放7个，满了就输了！来来来，让我看看你的反应速度！',
    nextSceneId: 'logic_match_songyu'
  },
  'logic_match_songyu': {
    id: 'logic_match_songyu',
    background: BACKGROUNDS.CANTEEN,
    text: '颂宇兴奋地拿出一个逻辑匹配游戏，上面画着各种论点图标。',
    isMiniGame: true,
    miniGameType: MiniGameType.LogicMatch,
    miniGameTarget: CharacterId.SongYu,
    nextSceneId: 'logic_match_songyu_complete'
  },
  'logic_match_songyu_complete': {
    id: 'logic_match_songyu_complete',
    background: BACKGROUNDS.CANTEEN,
    character: CharacterId.SongYu,
    text: '哇！你太厉害了！反应超快！下次我带你去操场跑步，看谁更快！',
    nextSceneId: 'meet_yichen'
  },
  'meet_yichen': {
    id: 'meet_yichen',
    background: BACKGROUNDS.TEA_ROOM,
    location: 'FB楼顶层 休息室',
    text: '不知不觉间，我走进了那个充满茶香的角落。一宸正对着棋盘独自沉思。',
    nextSceneId: 'yichen_intro'
  },
  'yichen_intro': {
    id: 'yichen_intro',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '你来了。有些胜负，在开口之前就已经注定了。你相信命运吗？',
    choices: [
      { text: '我更相信手中的论据。', nextSceneId: 'yichen_logic', affectionImpact: { yichen: 2 } },
      { text: '我相信此时此刻的相遇。', nextSceneId: 'yichen_destiny', affectionImpact: { yichen: 5 } }
    ]
  },
  'yichen_logic': {
    id: 'yichen_logic',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '务实的态度。在辩论台上这很好，但在人生中... 可能会错过很多风景。不过，在决赛之前，我想请你玩个游戏。',
    nextSceneId: 'logic_match_yichen_tutorial'
  },
  'yichen_logic_skip': {
    id: 'yichen_logic_skip',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '务实的态度。在辩论台上这很好，但在人生中... 可能会错过很多风景。不过，决赛在即，你准备好了吗？',
    nextSceneId: 'minigame_final'
  },
  'yichen_destiny': {
    id: 'yichen_destiny',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '（他露出神秘的微笑）有趣。那么，就让我看看，这份"注定"能带你走到哪里。不过在此之前，我想请你玩个游戏。',
    nextSceneId: 'logic_match_yichen_tutorial'
  },
  'yichen_destiny_skip': {
    id: 'yichen_destiny_skip',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '（他露出神秘的微笑）有趣。那么，就让我看看，这份"注定"能带你走到哪里。决赛在即，你准备好了吗？',
    nextSceneId: 'minigame_final'
  },
  'logic_match_yichen_tutorial': {
    id: 'logic_match_yichen_tutorial',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    speakerName: '一宸',
    text: '这是一个逻辑匹配游戏，就像"羊了个羊"那样的消消乐。规则很简单：点击上方被遮挡的方块，将相同类型的论点收集到下方的槽位中。每收集三个相同类型的论点，它们就会被消除。',
    nextSceneId: 'logic_match_yichen_tutorial2'
  },
  'logic_match_yichen_tutorial2': {
    id: 'logic_match_yichen_tutorial2',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    speakerName: '一宸',
    text: '方块是分层的，只有上层的方块没有被遮挡时才能点击。下方的槽位最多只能放7个方块，如果槽位满了还没有消除，那就输了。就像人生的选择，每一步都要深思熟虑。',
    nextSceneId: 'logic_match_yichen'
  },
  'logic_match_yichen': {
    id: 'logic_match_yichen',
    background: BACKGROUNDS.TEA_ROOM,
    text: '一宸拿出一个优雅的逻辑匹配游戏，仿佛在邀请你进入一场思维的舞蹈。',
    isMiniGame: true,
    miniGameType: MiniGameType.LogicMatch,
    miniGameTarget: CharacterId.YiChen,
    nextSceneId: 'logic_match_yichen_complete'
  },
  'logic_match_yichen_complete': {
    id: 'logic_match_yichen_complete',
    background: BACKGROUNDS.TEA_ROOM,
    character: CharacterId.YiChen,
    text: '（一宸轻轻点头）很好。你的思维很清晰，就像这杯茶，清澈而深邃。决赛时，期待你的表现。',
    nextSceneId: 'minigame_final'
  },
  'minigame_final': {
    id: 'minigame_final',
    background: BACKGROUNDS.COURT,
    chapterName: '第三章：结辩之夜',
    location: '毒素湖邀请赛 决赛现场',
    text: '决胜的一刻到了，温福抛出了他最核心的论点。',
    isMiniGame: true,
    miniGameType: MiniGameType.Debate,
    miniGameTarget: CharacterId.WenFu,
    miniGameStatement: '故事的结局不重要',
    choices: [
      { text: '（逻辑型）结局只是故事中所有因果链条的最终显现。因此，重要的不是结局这个"点"，而是塑造它的整个过程。', nextSceneId: 'ending_decider', rebuttalType: RebuttalType.Logic, affectionImpact: { wenfu: 5 } },
      { text: '（情感型）动人的从来不是结局的瞬间，而是过程中引发的情感投入', nextSceneId: 'ending_decider', rebuttalType: RebuttalType.Emotion, affectionImpact: { songyu: 5, laoge: 5 } },
      { text: '（哲思型）故事是人类理解存在与时间的工具。将其意义系于一个终结点，是简化了生命与叙事本有的开放性。', nextSceneId: 'ending_decider', rebuttalType: RebuttalType.Special, affectionImpact: { yichen: 10 } }
    ]
  },
  'ending_decider': {
    id: 'ending_decider',
    background: BACKGROUNDS.COURT,
    text: '决赛结束了。灯光渐暗，我站在舞台中央，心里已经有了答案。',
    nextSceneId: 'trigger_ending'
  }
};